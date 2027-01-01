// Dakio Harmony, English. Same shape as harmony.bn.js, written for English
// readers rather than translated line by line. The Bangla file is the one the
// owner approved; when a fact changes there, change it here too. House rule:
// no en dash or em dash. {x} is filled in by lib/harmony.js#fill.

const TEAM_NAMES = { nova: "Nova", sales: "Sales", stock: "Stock", finance: "Finance", marketing: "Marketing", social: "Social", ads: "Ads", customer: "Customer", research: "Research" };

const copy = {
  badge: "Dakio Harmony",
  start: "Open your store",
  soon: "Coming soon",
  soonShort: "Soon",
  names: TEAM_NAMES,
  roles: { nova: "Runs the team, takes orders", sales: "Picks what to sell", stock: "Watches your stock", finance: "Guards your profit", marketing: "Finds the idea", social: "Writes and designs", ads: "Runs your ads", customer: "Brings buyers back", research: "Reads the market" },
  products: { nagra: "Embroidered nagra", saree: "Jamdani saree", coti: "Handworked koti", bangle: "Bangle set" },

  home: {
    meta: {
      title: "Dakio | Just add your products, Dakio brings the orders",
      description: "Nova and its team make your posts, run your ads and take orders in the chat. No monthly fee: 5% only when an order we brought is delivered. Your website, couriers, stock and accounts are in the same app.",
    },
    h1: ["Just add your products.", "Dakio brings the orders."],
    lead: {
      ads: "We make posts for your products, run your ads, answer your customers' messages and take the orders.",
      soon: "We make posts for your products, answer your customers' messages and take the orders.",
      fee: "Dakio is beside you with a full team to grow your business.",
    },
    second: "See the team work",
    under: "No card needed to open",
    worksWith: "Works with",
    calc: {
      h2: "Ten orders come in. How much do you keep?",
      lead: "Put in your own prices. No cost is hidden, and that includes ours.",
      price: "Selling price",
      cost: "What it costs you",
      ad: "Ad cost to win one order",
      note: "We assume 2 of the 10 come back, at {ret} a return. The customer pays delivery. This is a sum, not a promise. A 3 day test shows the real cost.",
      good: "You keep, from 10 orders",
      bad: "A loss at this price",
      badLine: "The team will not advertise this product. Raise the price or pick another one.",
      income: "In from 8 deliveries",
      parts: ["Cost of the 8 products", "Ads, to win 10 orders", "Cost of 2 returns", "Dakio 5%, on the 8 only"],
      left: "You keep",
      loss: "Loss",
    },
    team: { h2: "One Nova, and eight more", lead: "Each has one job. One finishes and hands over to the next. You just say yes or no.", all: "See what each one does" },
    trust: {
      h2: ["Not one taka is spent", "without your yes"],
      items: [
        ["Say how much you will spend, first", "Your ads run inside the amount you set."],
        ["No orders? The ad stops itself", "Money going out and no orders coming in? The team stops the ad."],
        ["Ad money goes straight to Meta", "From your own card. Dakio never touches it."],
      ],
      draft: "Ad draft",
      alt: "The ad picture for the nagra",
      rows: [["Test", "3 days, {day} a day"], ["Most it can cost", "{max}"], ["Could bring", "5 to 9 orders"]],
      yes: "Yes, run it",
      no: "No",
      saidYes: "It is running. I will bring the result in 3 days.",
      saidNo: "All right. Nothing was spent.",
      again: "Show me again",
    },
    kit: {
      h2: "And everything you need once the orders come",
      items: [
        ["Your own website", "An online shop in your name, designed and ready to open.", "/templates"],
        ["One inbox", "Messenger, Instagram and WhatsApp messages in one place.", "/front-office"],
        ["Couriers and COD", "Book pickups and see when your cash is due.", "/shops#courier"],
        ["Help catching fake orders", "See the risky buyers before you ship.", "/shops#fake"],
        ["Stock and accounts", "What you have and what you made, on one page.", "/shops#money"],
        ["Your shop counter", "Counter sales come out of the same stock.", "/store"],
      ],
    },
    plans: { h2: "Which plan is yours?", lead: "5% an order while you are small. When orders grow, Business, with no commission.", link: "Which is cheaper for me?" },
    faq: {
      h2: "Good questions",
      items: [
        ["What do I pay if no orders come?", "Nothing to Dakio. If you run an ad, Meta charges for it whether orders come or not. That is why we start with a small 3 day test and a limit you set first."],
        ["Who pays for the ads?", "You do, from your own card, straight to Meta. Dakio takes nothing from it."],
        ["Is it 5% on my own customers too?", "Not when you write the order yourself. The 5% is only on orders from our posts or ads, and orders Nova takes in the chat. If an old customer orders in Nova's chat, the 5% applies."],
        ["What if I have no card?", "Ads will not run. The team still posts, answers your chats and takes orders."],
        ["Will the team cut my prices by itself?", "No. Prices, discounts and spending need your yes, or a limit you set beforehand."],
        ["Do you promise a number of orders?", "Nobody can know that beforehand. The team gives you its best guess, such as 5 to 9. Run it for 3 days and see how many really come."],
      ],
    },
    end: { h2: "Start with one product", lead: "Tell Nova which one you want to sell." },
  },

  film: {
    label: "How one pair of nagra gets sold",
    play: "Play",
    pause: "Pause",
    step: "Step {n}",
    nodes: { chat: "Chat", box: "Delivery", tick: "Your yes" },
    want: { say: "Just say what you want to sell.", sm: "Nova explains the rest to the team.", stock: "{price}, 60 pairs left", me: "I want to sell these nagra fast", nova: "All right. Let me check there is profit in it." },
    profit: { say: "Profit first, then the work.", sm: "If there is no profit, the team tells you early.", rows: ["10 orders, 8 delivered", "Cost of the products", "Ads and returns", "Dakio 5%"], left: "You keep" },
    post: { say: "Turns your photo into a post.", sm: "Your picture, with the words written in Bangla.", alt: "The poster made for the nagra" },
    ad: { say: "It runs only after your yes.", sm: "A small 3 day test first. If it goes well, it asks again.", t: "The nagra ad", d: ["3 days, {day} a day", "{max} at the very most"], yes: "Yes, run it" },
    page: { say: "It goes on your page only after your yes.", sm: "The Ads Agent is coming soon.", t: "The nagra post", d: ["On your Facebook page", "Tonight at 7"], yes: "Yes, post it" },
    chat: { say: "A customer writes. Nova takes the order.", sm: "Even at 2 at night. Price, size and address included.", lines: ["Do you have size 37? When can I get it in Dhaka?", "Yes, we have 37. 2 days in Dhaka. What is the address?", "Mirpur 10, house 14", "Your order is in. {price}, pay when it arrives."] },
    fee: { say: "Delivered? Only then, Dakio's 5%.", sm: "If it comes back, there is no fee.", item: "Nagra, size 37", done: "Delivered", paid: "Customer paid", from: "The order came", ads: "from our ad", soon: "from our post", fee: "Dakio's fee" },
  },

  harmony: {
    meta: {
      title: "Dakio Harmony | The AI team for your shop",
      description: "Nova, Sales, Finance, Marketing, Social, Ads, Customer, Stock and Research. See what each one does, what it never does, and where your yes is needed.",
    },
    badge: "Nine Agents, in harmony",
    h1: ["Your AI team,", "Dakio Harmony"],
    lead: "Nova in front, and eight more beside it. One makes posts, one runs ads, one keeps the accounts. Click a face to see what each one does.",
    never: "Never does",
    agents: {
      nova: { h: "You only talk to Nova", does: ["Listens to you and shares out the work", "Answers chats and takes orders", "Tells you at day's end what is done and what is left"], never: "Spends more credits than you gave it", art: { me: "I want 8 orders this week", nova: ["All right. Last week brought 5. I asked Sales to pick the products.", "Two posts need your yes."] } },
      sales: { h: "Knows what will sell now", does: ["Picks the products for the week", "Sets a day for each one", "Adds more when you fall behind the goal"], never: "Changes a price or an offer by itself", art: { t: "This week's picks", rows: [["nagra", "60 pairs in stock", "Sat"], ["saree", "14 in stock", "Mon"], ["coti", "23 in stock", "Wed"]] } },
      finance: { h: "No profit? It says no", does: ["Works out what you keep on each sale", "Tells you how far a discount is safe", "Stops products that lose money"], never: "Tells anyone what you paid for your goods", art: { t: "Can we discount it?", rows: [["nagra", "Still profit at 10% off", "Yes", "g"], ["bangle", "No profit after a discount", "No", "r"]] } },
      marketing: { h: "Finds the words that sell", does: ["Thinks up a fresh angle for each product", "Remembers Eid, Puja and Boishakh early", "Learns from what people answered"], never: "Sees what you paid for your goods", art: { t: "Three ideas for the nagra", lines: [["Handwork, seen up close", "Picked", "g"], ["The shoe that suits a saree"], ["Comfortable all day long"]] } },
      social: { h: "Words, pictures and posts are its job", does: ["Writes your posts in Bangla", "Makes posters from your product photos", "Puts them on your page at the right time"], never: "Posts anything without your yes", art: { alt: "The poster made for the saree" } },
      ads: { h: "It runs the ads. You hold the reins", does: ["Says first what orders the money could bring", "Tests small for 3 days", "Stops by itself when it costs too much"], never: "Spends one taka without your yes", art: { t: "The nagra ad", s: "3 day test finished", state: "Going well", spent: "Spent", orders: ["Orders", "7"], each: "Cost of one order", ask: "Needs your yes: run 10 more days?" } },
      customer: { h: "Never forgets someone who bought", does: ["Finds buyers who have been away a while", "Drafts a message for each of them", "Shows you who came back"], never: "Sends a message without your yes", art: { me: "Apu, how did you like the saree? The same weaver has three new colours. Shall I send photos?", nova: ["Yes please. Is there a blue?"] } },
      stock: { h: "Knows what is stuck and what is running out", does: ["Finds products that are not selling", "Tells you to buy before you run out", "Counts what sold since the goal began"], never: "Changes a price or an offer by itself", art: { t: "What it saw today", rows: [["nagra", "4 pairs sold in 3 weeks", "Stuck", "a"], ["bangle", "6 left", "Running out", "r"]] } },
      research: { h: "Brings news of what people want now", does: ["Watches the market for shops like yours", "Gives a short report once a week", "The team builds posts on that news"], never: "Messages your customers", art: { t: "What people look at this week", lines: [["Winter shawls and koti", "Rising", "g"], ["Wedding sarees", "Rising", "g"], ["Cotton three piece", "Falling", "r"]] } },
    },
    week: {
      h2: "What the team does in a week",
      lead: "The goal: 8 orders. Click through the days. This is a sample shop's week.",
      count: "{n} orders, goal 8",
      days: [
        ["Sat", "nova", 0, [["nova", "took the goal: 8 orders this week"], ["sales", "picked 3 products, the nagra first"]]],
        ["Sun", "social", 1, [["social", "made 4 posts, you said yes to 3"], ["nova", "took the first order in the chat, nagra in size 38"]]],
        ["Mon", "finance", 2, [["finance", "held back the bangle set, there was no profit in it"], ["sales", "brought in the koti instead"]]],
        {
          ads: ["Tue", "ads", 4, [["ads", "got your yes and began a 3 day test, {day} a day"], ["nova", "answered 19 people, 2 of them bought"]]],
          soon: ["Tue", "research", 4, [["research", "reported that people are looking for winter koti"], ["nova", "answered 19 people, 2 of them bought"]]],
        },
        ["Wed", "customer", 5, [["customer", "drafted messages for 23 past buyers"], ["nova", "sent them after your yes, 1 came back"]]],
        ["Thu", "marketing", 7, [["marketing", "saw that handwork photos get more replies"], ["social", "made a new post on that idea"]]],
        ["Fri", "nova", 8, [["nova", "reached 8 orders, 6 delivered and 2 on the way"], ["finance", "worked out Dakio's fee on the 6 delivered: {fee}"]]],
      ],
    },
    rules: {
      h2: "What the team does alone, and where it needs you",
      own: { t: "The team does it", items: ["Picking which product to sell first", "Writing posts, making pictures", "Answering customers", "Working out profit and stock", "Stopping an ad that costs too much"] },
      yes: { t: "It needs your yes", items: ["Putting a post on your page", "Cutting a price or making an offer", "Starting an ad or spending more", "Messaging past buyers", "Buying new stock"] },
    },
    proof: {
      h2: "See for yourself which orders the team brought",
      lead: "Every order says where it came from. On the ones you bring yourself, you pay nothing.",
      link: "See how the 5% works",
      fee: "Fee {x}",
      rows: [
        { t: "Order 1043, nagra", v: 1850, ads: "Saw the ad, came to the chat", soon: "Saw the post, came to the chat", paid: true },
        { t: "Order 1044, saree", v: 3200, ads: "You wrote it yourself" },
        { t: "Order 1045, koti", v: 1450, ads: "From a post, but it came back" },
      ],
    },
    end: { h2: "The team is ready. What are you selling?" },
  },

  // The same two packages in the words of a service business (/services). The 5%
  // is on product orders only; bookings carry no fee (owner, 2027-01-01).
  services: {
    plans: { h2: "Which plan is yours?", lead: "No monthly fee, and no fee on bookings. When work grows, take Business.", link: "See the pricing in full" },
    start: "Get started",
    startPlan: {
      sub: "No fee on bookings, however many come. If you sell products too, it is 5% only when an order we brought is delivered.",
      items: ["A booking website, calendar and inbox", "Quotes, invoices and who still owes you", "Dakio Harmony, the whole AI team", "{credits} free credits to begin", "Posts, ad drafts and chat replies free up to a limit", "Buy credits for extra designs, {packQty} for {packPrice}"],
    },
    business: {
      subYear: "{total} once a year. No commission.",
      zero: ["0% commission", ", if you sell products too"],
      items: ["{credits} credits a month", "{minutes} minutes of calls with Nova a month", "Up to {users} staff, each with a login", "Nova follows up by itself with clients who go quiet"],
    },
  },

  pricing: {
    meta: {
      title: "Dakio pricing | We earn when your orders come",
      description: "No monthly fee to start: 5% of the product price when an order we brought is delivered. When orders grow, Business from {biz} a month, with no commission.",
    },
    h1: ["We earn", "when your orders come"],
    lead: "No monthly fee to start. When orders grow, take Business and pay no commission.",
    period: { label: "How Business is billed", year: "Yearly", month: "Monthly" },
    startPlan: {
      name: "Start",
      price: "No monthly fee",
      sub: "5% of the product price when an order we brought is delivered. No orders, no fee.",
      items: ["Your own website, inbox, couriers and accounts", "Dakio Harmony, the whole AI team", "{credits} free credits to begin", "Posts, ad drafts and chat replies free up to a limit", "Buy credits for extra designs, {packQty} for {packPrice}"],
    },
    business: {
      name: "Business",
      per: " / month",
      subYear: "{total} once a year. No commission on any order.",
      subMonth: "Pay month by month. No commission on any order.",
      zero: ["0% an order", ", however many come"],
      items: ["{credits} credits a month", "{minutes} minutes of calls with Nova a month", "Up to {users} staff", "Nova follows up by itself and wins back abandoned carts"],
      cta: "Take Business",
    },
    compare: {
      h2: "When is Business cheaper?",
      sales: "Sales the team brings in a month",
      note: ["Above ", " a month, Business is cheaper. Nova tells you when that time comes."],
      startBar: "Start, 5%",
      none: "No orders came, so there is no fee.",
      start: "Start is better for now. It costs {x} less a month.",
      business: "Business is better now. It saves you {x} a month.",
    },
    fee: {
      h2: "Where the 5% applies, and where it does not",
      rows: [
        { ads: "Came from our ad or post, and was delivered", soon: "Came from our post, and was delivered", s: "A {of} product", of: 2000 },
        { ads: "Nova took the order in the chat, and it was delivered", s: "A {of} product", of: 800 },
        { ads: "Your own customer, an order you wrote yourself", s: "Whatever it is worth", of: 0 },
        { ads: "The customer refused it and it came back", s: "Wherever it came from", of: 0 },
        { ads: "A booking for your service", s: "However many come", of: 0 },
        { ads: "Delivery charge", s: "We count the product price only", of: 0 },
      ],
    },
    money: {
      h2: "Which money goes where",
      items: [
        { t: "Ad spend", to: "From your card to Meta", p: "You decide how much. Dakio takes nothing from it.", ads: true },
        { t: "5% of orders", to: "One bill to Dakio at month's end", p: "Pay by bKash or card. It lists every order and its fee." },
        { t: "Extra credits", to: "Buy only when you need them", packs: "{qty} credits {price}" },
      ],
    },
    faq: {
      h2: "Questions about price",
      items: [
        ["What are credits for?", "Extra work, such as a paid design. One design takes about 290 credits, which is about ৳29. Everyday posts and chat replies are free inside the limit."],
        ["If I do not pay the bill, does my shop close?", "No. The team stops working. Your shop stays open."],
        ["Can I go back from Business to Start?", "Yes. The monthly fee ends and it is 5% on orders we bring again."],
        ["I am on Free or Growth now. What happens to me?", "Your plan stays as it is. Nobody is moved to the new terms without being told."],
      ],
    },
    end: { h2: "Orders first, the bill after" },
  },
};

export default copy;
