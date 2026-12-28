import type { MainItem } from "@/lib/apiClient";

// Static home page content (snapshot of the `Main` collection).
// The home page renders this instead of calling /data/Main.
// To go back to the API-driven home page, see src/app/page.tsx.
//
// Order is: intro -> Mission + Vision (side by side, together "A") -> Impact
// -> Thematic Areas.
export const STATIC_HOME_ITEMS: MainItem[] = [
    {
        id: "First",
        order: 1,
        heading: "Youth Activism Nepal",
        subheading: "Engage, Empower and Impact",
        text: "Youth Activism Nepal (YAN) is a youth-led organization working to advance individual liberty, economic opportunity, responsible leadership, and open institutions in Nepal.\n\nWe empower young people to become independent thinkers, entrepreneurs, policy advocates, and community leaders through education, critical thinking, leadership development, public dialogue, and practical action.\n\nOur work is guided by principles including individual liberty, equal rights, economic freedom, entrepreneurship, personal responsibility, pluralism, the rule of law, and accountable governance.\n\nThrough programs such as John Galt School Nepal and our community-led initiatives, YAN connects ideas with action, helping young people understand the institutions that shape their lives, develop practical leadership skills, and create voluntary, locally driven solutions to social and economic challenges.\n\nOur long-term goal is a freer, more prosperous, peaceful, and open Nepal where individuals have the opportunity and responsibility to shape their own futures.",
        image: "https://i.postimg.cc/fLVFGm02/Logo.png",
        height_vh: 5,
        isHtml: false,
    },
    {
        id: "Second",
        order: 2,
        together: "A",
        heading: "Our Mission",
        text: '<span style="font-size: 30px; font-weight: 700;">To engage, empower, and impact youth by cultivating independent thinkers, advancing individual liberty, encouraging voluntary cooperation, and enabling people to take initiative, create value, and build sustainable solutions for thriving communities.</span>\n',
        height_vh: 1,
        isHtml: true,
    },
    {
        id: "Third",
        order: 3,
        together: "A",
        heading: "Our Vision",
        text: '<span style="font-size: 30px; font-weight: 700;">Our vision is a prosperous Nepal where individuals live with dignity, exercise their rights freely, and contribute meaningfully to society.</span>',
        height_vh: 1,
        isHtml: true,
    },
    {
        id: "Impact",
        order: 4,
        heading: "Our Impact",
        text: '<div class="md:w-4/5 mx-auto pb-16">\n  <div class="grid md:grid-cols-3 gap-8 text-center text-darkBlue">\n    <div class="flex flex-col items-center space-y-1">\n      <span class="text-4xl sm:text-5xl font-black tracking-tight text-black">65</span>\n      <p class="text-sm sm:text-base font-medium text-gray-600 max-w-[200px]">John Galt School Graduates</p>\n    </div>\n    <div class="flex flex-col items-center space-y-1">\n      <span class="text-4xl sm:text-5xl font-black tracking-tight text-black">5000+</span>\n      <p class="text-sm sm:text-base font-medium text-gray-600 max-w-[200px]">Students Reached</p>\n    </div>\n    <div class="flex flex-col items-center space-y-1">\n      <span class="text-4xl sm:text-5xl font-black tracking-tight text-black">19</span>\n      <p class="text-sm sm:text-base font-medium text-gray-600 max-w-[200px]">Districts Reached</p>\n    </div>\n  </div>\n</div>',
        height_vh: 1,
        isHtml: true,
    },
    {
        id: "Thematic",
        order: 5,
        heading: "Thematic Areas",
        text: '<div class="mx-auto pt-12 pb-16"><div class="grid gap-8 md:gap-10 xl:gap-14 md:grid-cols-2 text-textBlue text-sm sm:text-[15px] font-light leading-relaxed text-justify"><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">1️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Individual Liberty &amp; Human Dignity 🕊️🤝</h3><p>We advance the dignity, freedom, and equal rights of every individual. YAN promotes a society where people are empowered to make their own choices, pursue opportunity, and live free from discrimination, coercion, and unnecessary barriers.</p></div></div><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">2️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Free Enterprise &amp; Entrepreneurship 💡📈</h3><p>We champion entrepreneurship, voluntary exchange, and economic freedom as powerful drivers of opportunity and prosperity. We encourage young people to innovate, create value, build enterprises, and become economically self-reliant.</p></div></div><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">3️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Youth Leadership &amp; Personal Responsibility 🌟🧭</h3><p>YAN equips young people with the ideas, skills, and confidence to become responsible leaders and active citizens. We promote personal responsibility, self-reliance, voluntary cooperation, and peaceful solutions to social challenges.</p></div></div><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">4️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Public Policy Research &amp; Publications 📚🧠</h3><p>We conduct research and produce publications that examine barriers to freedom, opportunity, and prosperity in Nepal. Through evidence-based analysis, we encourage informed public debate and practical policy reforms that expand individual choice and economic freedom.</p></div></div><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">5️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Property Rights &amp; Market-Based Sustainability 🌱🏡</h3><p>We support secure property rights, responsible stewardship, and market-based approaches to environmental challenges. YAN promotes solutions that align incentives, encourage innovation, strengthen local ownership, and protect both economic opportunity and natural resources.</p></div></div><div class="flex items-start gap-4"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">6️⃣</div><div class="space-y-2 max-w-md"><h3 class="font-semibold text-lg text-darkBlue">Rule of Law, Civic Engagement &amp; Limited Government ⚖️🗳️</h3><p>We promote accountable institutions, equality before the law, transparent governance, and meaningful civic participation. We encourage young citizens to understand their rights, hold institutions accountable, and advocate for government that protects liberty rather than restricts it.</p></div></div><div class="flex items-start gap-4 md:col-span-2"><div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black text-lg sm:text-xl font-semibold">7️⃣</div><div class="space-y-2 max-w-2xl"><h3 class="font-semibold text-lg text-darkBlue">Civil Society, Local Solutions &amp; Community Resilience 🤝🏘️</h3><p>We believe strong communities grow through voluntary cooperation, local leadership, and independent civil society. YAN works to strengthen community capacity and encourage locally driven solutions that enable people to respond to challenges without unnecessary dependence on centralized institutions.</p></div></div></div></div>',
        height_vh: 3,
        isHtml: true,
    },
];
