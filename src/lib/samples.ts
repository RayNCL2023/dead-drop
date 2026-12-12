/** Training intercepts for the demo. Each one is fed in as pasted text. */
export const SAMPLES: { label: string; hint: string; channel?: string; text: string }[] = [
    {
        label: "Parcel redelivery",
        hint: "Email with full headers",
        text: `Return-Path: <bounce@mailer-rm-delivery.top>
Received: from mailer-rm-delivery.top (unknown [185.234.72.19]) by mx.google.com
Authentication-Results: mx.google.com; spf=softfail smtp.mailfrom=royalmail-redelivery.top; dkim=none; dmarc=fail header.from=royalmail-redelivery.top
From: Royal Mail <noreply@royalmail-redelivery.top>
Reply-To: support-desk@gmail.com
To: you@example.co.uk
Subject: Your parcel is on hold - action required within 24 hours
Date: Fri, 12 Dec 2026 09:14:02 +0000
Content-Type: text/html; charset=UTF-8

<p>Dear Customer,</p>
<p>We attempted to deliver your parcel today but were unable to as the shipping fee of <b>£1.45</b> was unpaid.</p>
<p>Your parcel will be returned to sender if payment is not received within <b>24 hours</b>.</p>
<p><a href="http://royalmail-redelivery.top/pay?id=GB88231">https://www.royalmail.com/track-your-item</a></p>
<p>Thank you,<br/>Royal Mail Customer Services</p>`,
    },
    {
        label: "Hi Mum",
        hint: "WhatsApp message",
        channel: "WHATSAPP",
        text: `Hi Mum, it's me. I dropped my phone down the toilet so this is my new number, you can delete the old one. Can you do me a massive favour? I need to pay a bill today but my banking app is locked on the new phone. It's £740, I'll pay you back tomorrow I promise. I'll send you the details. Please don't call, the mic on this phone isn't working yet x`,
    },
    {
        label: "Pull request review",
        hint: "Routine email, headers pass",
        text: `Return-Path: <noreply@github.com>
Received: from out-21.smtp.github.com (out-21.smtp.github.com [192.30.252.204]) by mx.google.com
Authentication-Results: mx.google.com; dkim=pass header.i=@github.com; spf=pass smtp.mailfrom=noreply@github.com; dmarc=pass header.from=github.com
From: Sam Patel <notifications@github.com>
To: you@example.co.uk
Subject: Re: [spyhack/dead-drop] Add domain age check (PR #14)
Date: Fri, 12 Dec 2026 11:02:44 +0000
Content-Type: text/plain; charset=UTF-8

@sampatel approved these changes.

Looks good. One nit on the timeout in signals.ts, happy for you to merge.

View it on GitHub:
https://github.com/spyhack/dead-drop/pull/14#pullrequestreview-2291

You are receiving this because you authored the thread.`,
    },
];
