import { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-i-am-focusing-on-laravel-again',
    index: 1,
    title: 'Why I Am Focusing on Laravel Again',
    cover: '/blog-thumbnail/spring-2-laravel.png',
    coverAlt: 'vSt4re project screenshot showing the KHQR checkout flow',
    date: '2026-10-15',
    readingTime: 5,
    tags: ['career'],
    excerpt:
      'After spending time building projects with Java and Spring Boot, I decided to focus on Laravel again. Not because I lost interest in Java, but because I want to align my skills with internship opportunities in Cambodia while continuing to grow as a backend developer.',
    body: [
      {
        type: 'paragraph',
        content:
          'Over the past few years, I have spent a lot of time learning Java and building backend applications with Spring Boot. I became comfortable working with REST APIs, database relationships, authentication, service layers, and backend architecture. I genuinely enjoy the structure and strong type system that Java provides.',
      },
      {
        type: 'paragraph',
        content:
          'However, when I started looking for software engineering internships in Cambodia, I noticed that Laravel and PHP appeared frequently in local job requirements. That made me reconsider where I should invest my learning time. I realized that having technical knowledge is important, but understanding what the local job market needs is important too.',
      },
      {
        type: 'heading',
        content: 'Why I am returning to Laravel',
      },
      {
        type: 'paragraph',
        content:
          'I have worked with Laravel before, especially while building projects like vPOS and eSt4re. Returning to Laravel does not feel like starting from zero. Instead, I can use what I already understand about backend development and apply it to the Laravel ecosystem.',
      },
      {
        type: 'list',
        content: 'What I want to improve in Laravel:',
        items: [
          'Writing clean and maintainable code using Laravel conventions',
          'Understanding service classes, actions, and application architecture',
          'Building secure REST APIs with authentication and authorization',
          'Working with Eloquent ORM, database transactions, and relationships',
          'Applying design patterns to solve real business problems',
        ],
      },
      {
        type: 'heading',
        content: 'I am not leaving Java and Spring Boot',
      },
      {
        type: 'paragraph',
        content:
          'One thing I want to make clear is that I am not giving up on Java or Spring Boot. I have already invested significant time in understanding the ecosystem, and I do not want that knowledge to go to waste. The concepts I learned, such as dependency injection, layered architecture, DTOs, exception handling, and security, are still useful regardless of the framework I use.',
      },
      {
        type: 'quote',
        content:
          'Learning a new technology does not mean forgetting the old one. Sometimes, it means choosing the right direction for your next opportunity.',
      },
      {
        type: 'heading',
        content: 'My current direction',
      },
      {
        type: 'paragraph',
        content:
          'For now, I want to prioritize Laravel, strengthen my practical backend development skills, and prepare myself for software engineering internship opportunities in Cambodia. At the same time, I will continue maintaining and improving my Java and Spring Boot knowledge through personal projects and practice.',
      },
      {
        type: 'paragraph',
        content:
          'I believe being a good developer is not about being loyal to one programming language or framework. It is about understanding problems, adapting to different environments, and continuously improving. My goal is to become a stronger software engineer, one project at a time.',
      },
      {
        type: 'quote',
        content:
          'ព្រោះពូៗនៅស្រុកខ្មែរគាត់នៅប្រើប្រាស់ Laravel framework ធម្មតាទេ xD! ហើយវាក៏មិនមែនជា​ language ដែលហួសដឺឡេដូចគេថាដែរ។',
      },
    ],
  },
  {
    slug: 'bakong-khqr-integration-lessons',
    index: 2,
    title: 'Lessons from Integrating Bakong KHQR Payments',
    cover: '/blog-thumbnail/khqr.png',
    coverAlt: 'KHQR QR code checkout screen on mobile',
    date: '2026-09-02',
    readingTime: 7,
    tags: ['backend', 'tutorial'],
    excerpt:
      "Real-world lessons from wiring up Cambodia's national QR payment standard in Laravel — including MD5 transaction polling, frontend check loops, and handling QR expiration.",
    body: [
      {
        type: 'paragraph',
        content:
          "Bakong KHQR is Cambodia's national interoperable QR payment scheme. When I integrated it into vSt4re using Laravel, generating the KHQR payload and MD5 hash via the official PHP SDK was straightforward—the real work was building a reliable polling flow between the frontend and Bakong's verification API.",
      },
      {
        type: 'heading',
        content: 'Generating the KHQR with strict expiration',
      },
      {
        type: 'paragraph',
        content:
          'Each checkout session generates an individual KHQR payload tied to the order number and exact USD amount. Setting a 5-minute expiration timestamp in milliseconds ensures stale QR codes cannot be paid long after inventory or session state has changed, while storing the returned MD5 hash lets us track the transaction later.',
      },
      {
        type: 'code',
        language: 'php',
        content: `public static function generate($amount, $order_number)
{
    $individualInfo = new IndividualInfo(
        bakongAccountID: env('BAKONG_ACCOUNT_ID'),
        merchantName: env('BAKONG_MERCHANT_NAME'),
        merchantCity: 'Phnom Penh',
        storeLabel: 'vSt4re KH',
        mobileNumber: env('BAKONG_MOBILE_NUMBER'),
        billNumber: $order_number,
        purposeOfTransaction: 'Purchase product.',
        currency: KHQRData::CURRENCY_USD,
        amount: $amount,
        expirationTimestamp: (string) ((int) floor(microtime(true) * 1000) + 5 * 60 * 1000)
    );

    $response = BakongKHQR::generateIndividual($individualInfo);
    if ($response->status['code'] == 0) {
        return $response->data; // includes qr string and md5 hash
    }

    throw new \\Exception("Failed to generate QR code.");
}`,
      },
      {
        type: 'heading',
        content: 'Polling via MD5',
      },
      {
        type: 'paragraph',
        content:
          'The frontend polls our Laravel verification endpoint every few seconds while the QR modal is open. On each poll, the backend checks local state first—returning early if the order is already marked paid or cancelled—before querying Bakong’s check_transaction_by_md5 endpoint with a strict 5-second timeout.',
      },
      {
        type: 'code',
        language: 'php',
        content: `public function check(string $transactionID)
{
    $payment = Payment::with('order')->where('transaction_id', $transactionID)->first();
    if (!$payment) {
        throw new ResourceNotFoundException("Payment transaction not found.");
    }

    if ($payment->order->status === OrderStatus::cancelled->value) {
        throw new \\Exception("Order cancelled, cannot complete payment.");
    }

    // Idempotency guard: skip external API call if already confirmed
    if ($payment->status === 'paid') {
        return ApiResponse::success([
            'id' => $payment->id,
            'transaction_id' => $payment->transaction_id,
            'status' => $payment->status,
        ]);
    }

    $response = Http::timeout(5)
        ->withToken(env('BAKONG_TOKEN'))
        ->post('https://api-bakong.nbc.gov.kh/v1/check_transaction_by_md5', [
            'md5' => $payment->md5,
        ]);

    if ($response->successful() && $response->json('responseCode') === 0) {
        $payment->update(['status' => 'paid']);
        $payment->order()->update(['status' => OrderStatus::confirmed->value]);
    }

    return ApiResponse::success([
        'id' => $payment->id,
        'transaction_id' => $payment->transaction_id,
        'status' => $payment->status,
    ]);
}`,
      },
      {
        type: 'list',
        content: 'Checklist before going live with Bakong KHQR polling:',
        items: [
          'Short-circuit early if payment status is already paid to avoid redundant NBC API calls',
          'Set an HTTP timeout (e.g., 5 seconds) so slow upstream responses do not pile up PHP workers',
          'Stop frontend polling immediately once status returns paid, cancelled, or expired',
          'Enforce a 5-minute expirationTimestamp on the QR payload and match it on the frontend timer',
          'Wrap payment and order status updates in a database transaction to prevent partial state updates',
        ],
      },
      {
        type: 'quote',
        content: 'When the frontend polls every few seconds, your local database check is your best rate limiter.',
      },
    ],
  },
  {
    slug: 'building-bacii-getting-google-search-traffic',
    index: 3,
    title: 'How bacii.online Got 2.5K Google Clicks in 28 Days',
    cover: '/blog-thumbnail/bacii.png',
    coverAlt: 'bacii.online score calculator interface',
    date: '2026-08-20',
    readingTime: 4,
    tags: ['career', 'thoughts'],
    excerpt:
      'Building Cambodia’s first public BAC II score calculator, setting up sitemap.xml, robots.txt, and head meta tags early, and turning a side project into 2.5K Google clicks in 28 days.',
    body: [
      {
        type: 'paragraph',
        content:
          "bacii.online started as a weekend project with a simple goal: help Cambodian students calculate their BAC II exam scores quickly without manual spreadsheets or guesswork. BAC II is Cambodia's national high school exit exam, and adding up weighted subjects on result day can be stressful—so building a clean, unique public score calculator for students felt immediately useful.",
      },
      {
        type: 'heading',
        content: 'Start with a real problem and a unique public tool',
      },
      {
        type: 'paragraph',
        content:
          'Organic search grows fastest when you solve an existing search demand with a focused tool. Students were already searching for ways to compute their BAC II scores, yet there was no fast, dedicated public calculator built specifically around their workflow. Putting the score calculator front and center with zero clutter made it easy to use on mobile right away.',
      },
      {
        type: 'heading',
        content: 'Set up property verification, sitemap.xml, robots.txt, and meta tags first',
      },
      {
        type: 'paragraph',
        content:
          'One of the biggest lessons from launching bacii.online is to treat search discoverability as part of the initial setup rather than an afterthought. Registering the site property, publishing a clean sitemap.xml and robots.txt, and configuring proper meta tags in the <head> (including title, description, and Open Graph tags) help search engines crawl, understand, and index your pages from day one.',
      },
      {
        type: 'list',
        content: 'What helped bacii.online reach 2.5K Google clicks in 28 days:',
        items: [
          'Applying site property verification early alongside a sitemap.xml and robots.txt',
          'Adding clear meta tags in the <head> and Open Graph tags for better search snippets and sharing',
          'Building a unique, student-focused public score calculator with fast load times',
          'Designing mobile-first for students checking scores on smartphones',
          'Saving calculation history locally so students can revisit scores effortlessly',
        ],
      },
      {
        type: 'heading',
        content: 'What I would do differently next time',
      },
      {
        type: 'paragraph',
        content:
          'If I started over, I would put sitemap.xml, robots.txt, property verification, <head> meta tags, and analytics in place before sharing the link widely. Shipping those foundations early removes guesswork and lets search engines start indexing your pages while real users test your tool.',
      },
      {
        type: 'quote',
        content:
          'Great SEO starts with a genuinely helpful tool—and gets traction much faster when your sitemap, robots.txt, and meta tags are ready on day one.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
