<?php

namespace Tests\Feature;

use Illuminate\Mail\Transport\ArrayTransport;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ContactSecurityTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Cache::flush();
        config([
            'mail.default' => 'array', 'mail.from.address' => 'sender@example.com',
            'mail.from.name' => 'Fictional QA', 'services.contact.to' => 'owner@example.com',
            'services.contact.cc' => 'copy@example.com', 'services.recaptcha.secret' => 'fictional-secret',
            'services.recaptcha.minimum_score' => 0.5,
        ]);
        Mail::purge();
        $this->assertInstanceOf(ArrayTransport::class, Mail::mailer()->getSymfonyTransport());
        Http::preventStrayRequests();
    }

    private function body(array $overrides = []): array
    {
        return array_merge([
            'name' => 'Fictional QA', 'email' => 'fictional-local-security-test@gmail.com',
            'message' => 'A fictional local regression test, never sent.',
            'recaptchaToken' => 'fictional-token',
        ], $overrides);
    }

    private function sentCount(): int
    {
        return Mail::mailer()->getSymfonyTransport()->messages()->count();
    }

    private function verification(array $overrides = []): void
    {
        Http::fake(['www.google.com/recaptcha/api/siteverify' => Http::response(array_merge([
            'success' => true, 'score' => 0.9, 'action' => 'contact_form', 'hostname' => 'anastanveer.com',
        ], $overrides))]);
    }

    public function test_valid_verified_enquiry_preserves_two_array_only_emails_and_success_contract(): void
    {
        $this->verification();
        $this->postJson('/api/contact', $this->body())->assertOk()->assertExactJson(['success' => true]);
        $this->assertSame(2, $this->sentCount());
        Http::assertSentCount(1);
    }

    public function test_honeypot_or_missing_token_never_verifies_or_sends(): void
    {
        $this->postJson('/api/contact', $this->body(['_honey' => 'robot']))->assertStatus(422);
        $body = $this->body(); unset($body['recaptchaToken']);
        $this->postJson('/api/contact', $body)->assertStatus(422);
        Http::assertNothingSent(); $this->assertSame(0, $this->sentCount());
    }

    public function test_missing_recaptcha_secret_fails_closed(): void
    {
        config(['services.recaptcha.secret' => '']);
        $this->postJson('/api/contact', $this->body())->assertStatus(422);
        Http::assertNothingSent(); $this->assertSame(0, $this->sentCount());
    }

    public function test_rejected_low_score_or_wrong_action_cannot_send_mail(): void
    {
        foreach ([['success' => false], ['score' => 0.1], ['action' => 'another_action']] as $result) {
            $this->verification($result);
            $this->postJson('/api/contact', $this->body())->assertStatus(422);
        }
        $this->assertSame(0, $this->sentCount());
    }

    public function test_server_side_rate_limit_remains_effective_before_mail_work(): void
    {
        for ($i = 0; $i < 5; $i++) $this->postJson('/api/contact', $this->body(['_honey' => 'robot']))->assertStatus(422);
        $this->postJson('/api/contact', $this->body(['_honey' => 'robot']))->assertStatus(429)->assertHeader('Retry-After');
        Http::assertNothingSent(); $this->assertSame(0, $this->sentCount());
    }

    public function test_email_control_characters_are_rejected_before_verification_and_mail(): void
    {
        $this->postJson('/api/contact', $this->body(['email' => "visitor@example.com\r\nBcc: other@example.com"]))
            ->assertStatus(422)->assertJsonValidationErrors('email');
        Http::assertNothingSent(); $this->assertSame(0, $this->sentCount());
    }

    public function test_oversized_input_is_rejected_without_external_verification(): void
    {
        $this->postJson('/api/contact', $this->body(['name' => str_repeat('x', 121), 'message' => str_repeat('x', 5001)]))
            ->assertStatus(422)->assertJsonValidationErrors(['name', 'message']);
        Http::assertNothingSent(); $this->assertSame(0, $this->sentCount());
    }

    public function test_confirmation_html_escapes_visitor_text(): void
    {
        $this->verification();
        $text = '<script>fictional()</script>';
        $this->postJson('/api/contact', $this->body(['message' => $text]))->assertOk();
        $sent = Mail::mailer()->getSymfonyTransport()->messages()->last()->getOriginalMessage();
        $this->assertStringNotContainsString($text, $sent->getHtmlBody());
        $this->assertStringContainsString('&lt;script&gt;', $sent->getHtmlBody());
    }
}
