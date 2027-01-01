// Structured-data copy — Bangla. Feeds lib/seo.js for the /bn graph, so the
// FAQ rich results that show up on Bangla searches are in Bangla.
// Plan names and payment brands stay English, matching the pricing page.

const seo = {
  home: "হোম",

  organizationDescription:
    "Dakio এক অ্যাপে পুরো ব্যবসা চালায়: ওয়েবসাইট, অর্ডার, কাস্টমার, কুরিয়ার, বুকিং আর পেমেন্ট, সাথে প্রতিটা কাজে AI সিইও Nova। বাংলাদেশে তৈরি, সব দেশের ব্যবসার জন্য।",

  applicationDescription:
    "দোকান আর সার্ভিস ব্যবসার জন্য এক অ্যাপ, সাথে AI সিইও Nova: ওয়েবসাইট, ইনবক্স, অর্ডার, বুকিং, কাস্টমার পেজ আর টাকার হিসাব। বাংলাদেশে bKash, Nagad, কুরিয়ার আর ক্যাশ অন ডেলিভারি সাথেই।",

  offers: [
    { name: "শুরু", price: "0", priceCurrency: "BDT", description: "মাসিক ফি নেই। Dakio-র আনা অর্ডার ডেলিভার হলে পণ্যের দামের 5%।" },
    { name: "Business", price: "6990", priceCurrency: "BDT", description: "৳6,990/মাস, বা বছরে একবারে ৳59,880। কোনো অর্ডারে কমিশন নেই।" },
  ],

  pageNames: {
    "/": "হোম",
    "/harmony": "Dakio Harmony",
    "/nova": "Nova",
    "/store": "The Complete Store",
    "/store-studio": "Store Studio",
    "/grow": "Grow Suite",
    "/ads": "Ads Gallery",
    "/front-office": "Front Office",
    "/switch": "Dakio-তে আসুন",
    "/shops": "দোকানের জন্য",
    "/services": "সার্ভিসের জন্য",
    "/calls": "Dakio Calls",
    "/pricing": "প্ল্যান ও দাম",
    "/about": "Dakio সম্পর্কে",
    "/blog": "ব্লগ",
    "/contact": "যোগাযোগ",
    "/developers": "ডেভেলপার",
    "/templates": "টেমপ্লেট",
  },

  switchFaq: [
    ["আমার Google র‍্যাঙ্কিং কি নষ্ট হবে?", "না। প্রতিটি পুরোনো URL স্থায়ীভাবে তার নতুন ঠিকানায় রিডাইরেক্ট হবে এবং ডোমেইন আপনারই থাকবে। ফলে Google নতুন ঠিকানাগুলো ঠিকভাবে শনাক্ত করতে পারবে।"],
    ["পুরোনো থিমের কী হবে?", "এক প্ল্যাটফর্মের থিম অন্য প্ল্যাটফর্মে সরাসরি নেওয়া যায় না। Store Studio-তে থিম গ্যালারি, নিজের ব্র্যান্ডের রং ও বাংলা ফন্ট ব্যবহার করে এক বিকেলেই নতুন স্টোরফ্রন্ট সাজাতে পারবেন—ডেভেলপার লাগবে না।"],
    ["Dakio ছাড়তে চাইলে কি আটকে যাব?", "না। কোনো দীর্ঘমেয়াদি চুক্তি নেই, বিল মাসিক এবং প্রোডাক্ট, কাস্টমার ও অর্ডারের ডেটা যেকোনো সময় CSV-তে এক্সপোর্ট করা যায়। ব্যবসা আটকে রেখে নয়, ভালো সেবা দিয়েই আমরা আপনাকে ধরে রাখতে চাই।"],
  ],
};

export default seo;
