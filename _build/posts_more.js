// More blog posts (gift guides). Same format as posts.js, plus:
//   coverImg: "/images/…" uses a picture instead of a product as the cover
//   {{maker:KEY}} inserts a card for a personalise-it page: name, family, wish, wish:<occasion-slug>, pet, petcase, initials, cases, wallart
module.exports = [
{
  slug: "valentines-day-gifts-india-personal",
  title: "Valentine's Day Gifts in India That Actually Feel Personal",
  desc: "Thoughtful Valentine's Day gift ideas for India that say something real: personalised mugs with your own words, gifts for new couples, long-distance love and couples who have been together for years.",
  date: "2026-12-11",
  coverImg: "/images/cover-valentines-day-gifts-india-personal.jpg",
  excerpt: "Roses wilt by Tuesday. Here's how to give something that still means something in March, whether you've been together three months or thirteen years.",
  body: `
<p>Every February the same thing happens. The flower shops triple their prices, the malls turn pink, and somewhere a person is standing in front of a shelf of identical teddy bears wondering if this is really the best they can do.</p>
<p>It isn't. The gifts people remember aren't the expensive ones. They're the ones that prove you were paying attention.</p>

<h2>Start with one small true thing</h2>
<p>Before you buy anything, write down one thing only the two of you would understand. The nickname nobody else uses. The chai stall where you had your first proper conversation. The movie you've both watched four times. The way they say "five minutes" and mean forty.</p>
<p>That one line is your gift. Everything else is just packaging.</p>

<h2>If it's new (a few weeks or months in)</h2>
<p>Keep it light. A big, serious gift this early can feel like pressure. Something they'll use every day, with a small personal touch, says "I like you" without saying "I've planned our wedding".</p>
<p>A mug with a short line on it works beautifully here. Not a paragraph. Just a phrase that makes them smile at 8am.</p>
{{maker:wish:love}}
<p>Or skip the wording altogether and pick one of our ready-made <a href="../valentines-couple-mugs/#ready">Valentine's Day love mugs</a>: two people under a big moon, a rainy auto ride, filter coffee for two.</p>
{{product:mug-same-moon-couple-mug}}

<h2>If you've been together for years</h2>
<p>This is where gifts get lazy, because "they already know I love them". They do. But being reminded still lands differently. Think back to something from early on and bring it back. The date you met. A line from your first long text conversation. What you called each other before you had proper pet names.</p>
<p>Put it somewhere they'll see it every morning. That's the whole trick.</p>
{{maker:name}}
<p>If you both drink from it, make it a pair. Our <a href="../valentines-couple-mugs/#make">personalised couple mugs</a> have the two of you drawn on the front and a handwritten-style note from each of you on the back.</p>

<h2>If you're apart this year</h2>
<p>Long distance is hard, and Valentine's Day can make it harder. A gift that arrives at their door is a small way of being there. Pick something they'll use when they're missing you: their morning coffee, their phone in their hand all day.</p>
<p>Write the message as if you're sitting across from them. It doesn't need to be clever. "Counting the days" is enough when it's true.</p>
<p>There's a <a href="../valentines-couple-mugs/?d=miles#make">two cities design</a> for exactly this: your city on one mug, theirs on the other, and a dotted line between them.</p>

<h2>If there's a third member of the family</h2>
<p>Some couples are really a trio: you, them, and a dog who sleeps exactly where you want to put your feet. A portrait of your pet on a mug is the kind of gift that gets an immediate "oh my god" and a photo on the family WhatsApp group.</p>
{{product:mug-custom}}

<h2>What to write (if you're stuck)</h2>
<ul>
<li>"Still my favourite person to do nothing with."</li>
<li>"You + me + this mug = Sunday."</li>
<li>"Thank you for laughing at my terrible jokes."</li>
<li>"Home is wherever you are. Even when you're grumpy."</li>
</ul>
<p>Or just their name and the date you met. Honestly, that's often the one that makes people cry.</p>

<h2>A few practical things</h2>
<p>Personalised gifts are made to order, so give yourself time. Our mugs take 4 to 9 days to reach Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. If you order by the end of January, you won't be panicking on the 13th.</p>
<p>And add a handwritten note. Even two lines. It costs nothing and it's the part they'll keep in a drawer for years.</p>
`
},
{
  slug: "personalised-birthday-gifts-every-age",
  title: "Personalised Birthday Gifts for Every Age (That Don't Feel Generic)",
  desc: "Birthday gift ideas from kids to grandparents: what works at each age, what to write, and personalised gifts that people actually keep.",
  date: "2026-12-11",
  coverImg: "/images/cover-personalised-birthday-gifts-every-age.jpg",
  excerpt: "A birthday is the one day a year that's entirely about one person. Here's how to give something that feels like it was made for them, at any age.",
  body: `
<p>Most birthday gifts are chosen in a hurry. A WhatsApp reminder at 9pm, a quick scroll, a "this'll do". And most of them are forgotten by the next birthday.</p>
<p>The ones that stick have their name on them, or a line that sounds like you, or a reference only they'll get. Here's how to find that, age by age.</p>

<h2>For kids (6 to 12)</h2>
<p>Kids love seeing their own name on things. It's ownership in its purest form: <em>this is mine, nobody else's</em>. A mug with their name for milk or hot chocolate becomes "their" mug instantly, and they'll fight siblings over it.</p>
<p>Keep the design bright and simple. A big name, maybe an initial, maybe their favourite animal.</p>
{{maker:initials}}

<h2>For teenagers</h2>
<p>Teenagers are hard. Too childish and they're embarrassed. Too adult and they're bored. The safe zone is something useful that matches who they're trying to be. A phone case is perfect: they hold their phone more than anything else they own, and the design says something about them.</p>
<p>Ask a parent or friend for their exact phone model first. Getting it wrong is the one thing that turns a great gift into a return.</p>
{{maker:cases}}

<h2>For friends in their 20s</h2>
<p>This is the age of hostel rooms, first flats and first jobs. Something for their desk or their kitchen, with a line that only your friendship would make sense of, beats anything from a gift shop.</p>
<p>"Happy birthday, you absolute disaster" is a perfectly valid message between best friends.</p>
{{maker:wish:birthday}}

<h2>For parents</h2>
<p>Parents always say "don't get me anything". They mean it, and they also don't mean it at all. What they want is proof that you think about them when you're not with them. Their name, or what you call them, on something they'll use every morning does exactly that.</p>
{{maker:family}}

<h2>For grandparents</h2>
<p>Ajji, Paati, Nani, Dadi. They've received a lifetime of gifts, and most are in a cupboard somewhere. A mug with what the grandkids call them, and a line like "Best filter coffee in town", ends up on the kitchen counter and gets shown to every visiting aunty.</p>

<h2>What to write on a birthday mug</h2>
<ul>
<li>Just their name and the year: simple and sweet.</li>
<li>"Another year of being awesome. Happy birthday!"</li>
<li>"Older, wiser, still the same idiot I love."</li>
<li>"To the best Appa in the world. Happy 60th."</li>
<li>An inside joke. Always the inside joke.</li>
</ul>

<h2>Give yourself a week</h2>
<p>Personalised gifts are made fresh for each order, so they can't be picked off a shelf the night before. Order about a week ahead: we deliver to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi in 4 to 9 days, often sooner.</p>
`
},
{
  slug: "anniversary-gift-ideas-by-year",
  title: "Anniversary Gift Ideas by Year: 1st, 5th, 10th, 25th and Beyond",
  desc: "What to give for every anniversary, from the first year to the silver jubilee, including gifts for your parents' anniversary and what to write.",
  date: "2026-12-11",
  coverImg: "/images/cover-anniversary-gift-ideas-by-year.jpg",
  excerpt: "One year feels like a miracle. Twenty-five feels like a lifetime. Here's how to mark each one with something that matches the moment.",
  body: `
<p>There's a list somewhere that says the first anniversary is paper, the fifth is wood and the tenth is tin. It's a lovely tradition, but in real life most of us don't care what metal it is. We care that the other person remembered, and that they put a little thought into it.</p>
<p>Here's what tends to work at each stage.</p>

<h2>1st anniversary: the "we did it" year</h2>
<p>The first year is full of firsts: first fight about whose turn it is to do the dishes, first festival together as a couple, first time you met each other's extended family and survived. Mark it with something that captures one of those moments.</p>
<p>Your wedding date and both your names on a pair of matching mugs is simple and becomes part of your morning routine together.</p>
{{maker:wish:anniversary}}

<h2>5th anniversary: real life has arrived</h2>
<p>Five years in, life is busy. Jobs, maybe kids, maybe a pet, definitely a lot of EMIs. A gift at this point should feel like a pause. A small reminder of why you started.</p>
<p>Write something you'd never say out loud on a regular Tuesday. "I'd still choose you" hits differently at year five.</p>

<h2>10th anniversary: a decade of you</h2>
<p>Ten years deserves a little more. If you have a home you've built together, something for the walls says "this is ours". A photo of the two of you, properly framed, from a moment that matters, is one of those gifts that quietly becomes part of the house.</p>
{{maker:wallart}}

<h2>25th: the silver jubilee</h2>
<p>Most of us will give this one to our parents rather than receive it. And it's a big deal. Twenty-five years of choosing each other, through everything.</p>
<p>Gifts for parents' anniversaries work best when the kids come together on them. A pair of mugs with what you call them ("Amma & Appa", "Mummy & Papa") and the year they married is one of those things they'll show off to every relative who visits.</p>
{{maker:family}}

<h2>What to write</h2>
<ul>
<li>Both names and the wedding date. Classic for a reason.</li>
<li>"Still my favourite hello and hardest goodbye."</li>
<li>"10 years, 2 kids, 1 dog, 0 regrets."</li>
<li>"Happy 25th, Amma & Appa. Thank you for showing us what love looks like."</li>
</ul>

<h2>One honest tip</h2>
<p>Whatever you give, say something too. Out loud, or in a note. The gift is the excuse; what you say is the actual present.</p>
<p>Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi, so plan a week or so ahead.</p>
`
},
{
  slug: "gifts-for-dog-and-cat-parents-india",
  title: "Gifts for Dog and Cat Parents in India (They'll Love These More Than Chocolates)",
  desc: "Gift ideas for pet lovers in India: custom pet portrait mugs, pet phone cases, funny dog and cat mugs, and what to write for the dog mom or cat dad in your life.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-dog-and-cat-parents-india.jpg",
  excerpt: "If their phone gallery is 90% dog, you already know what to get them. Here's how to make it special.",
  body: `
<p>You know the type. Their WhatsApp DP is their dog. Their screen time is mostly photos of their cat sleeping in weird positions. They say "my baby" and they're not talking about a human.</p>
<p>Buying for pet parents is actually easy, because they've already told you exactly what they love most. You just have to put it on something.</p>

<h2>The gift that gets an actual scream: their own pet</h2>
<p>A portrait of their actual pet, on something they use every day, is the single most reliable "oh my god" gift we know of. People cry. People post it immediately. People's mothers ask for one.</p>
<p>All you need is a clear photo of the pet. Steal one from their Instagram if you have to. Upload it, add the pet's name, and see the mug before you order.</p>
{{product:mug-custom}}
<p>Not sure which photo will work? We wrote a whole guide on <a href="how-to-take-pet-photo-for-custom-portrait.html">taking a pet photo that makes a great portrait</a>. Short version: good light, eye level, face clearly visible.</p>

<h2>For the one who's always on their phone</h2>
<p>Which is every pet parent, because they're always showing you photos. Put the pet on the back of the phone itself.</p>
{{product:case-custom}}

<h2>If you don't have a photo</h2>
<p>A funny pet mug says "I know you" without needing any personal details. These work great for colleagues, Secret Santa, or a friend who just adopted.</p>
{{product:mug-life-is-better-with-dogs-mug}}
{{product:mug-cat-lady-in-bloom-mug}}

<h2>For the one who just adopted</h2>
<p>New pet parents are exhausted, thrilled and covered in fur. A "welcome to the family" gift with the new pet's name is incredibly sweet, and it marks a moment they'll remember for the next fifteen years.</p>
{{maker:wish:pet-lovers}}

<h2>What to write</h2>
<ul>
<li>"World's okayest dog mom." (Said with love.)</li>
<li>"Bruno's favourite human."</li>
<li>"I work hard so my cat can have a better life."</li>
<li>"Life is better with paws."</li>
<li>Just the pet's name, big and proud.</li>
</ul>

<h2>A gentle note for pet loss</h2>
<p>If someone has lost a pet recently, a portrait can be one of the kindest things you can give. It's a small way to keep them around. Just check with someone close to them first whether it would feel comforting or too soon.</p>

<p>Everything is made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "gifts-for-amma-appa-ajji-paati",
  title: "Gifts for Amma, Appa, Ajji and Paati That Say What We Never Say Out Loud",
  desc: "Meaningful gifts for Indian parents and grandparents: personalised mugs with what you call them, what to write, and ideas for birthdays, anniversaries and just-because days.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-amma-appa-ajji-paati.jpg",
  excerpt: "We're not great at saying 'I love you' to our parents. A small gift can say it for us.",
  body: `
<p>Here's a thing many of us have in common: we're terrible at telling our parents we love them. We'll show it by fixing their phone, by calling to ask if they've eaten, by arguing about whether they should be lifting that heavy bag. But the actual words? Rarely.</p>
<p>That's what makes a small personal gift so powerful for parents and grandparents. It says the thing we don't.</p>

<h2>Use what you actually call them</h2>
<p>Not "Mother". Not "Dad". Whatever you actually call them at home. Amma. Appa. Achan. Mummy. Papa. Aai. Baba. And for grandparents: Ajji, Paati, Nani, Dadi, Thatha, Ammamma, Ajja.</p>
<p>Seeing that word on something, in a nice font, does something to a parent's heart. It's their whole identity to you, in one word.</p>
{{maker:family}}

<h2>Add one line that's specifically them</h2>
<p>This is where it gets good. Think of the thing they're famous for in the family:</p>
<ul>
<li>"Best filter coffee in town"</li>
<li>"Chief Worrier, Since 1989"</li>
<li>"Have you eaten?" (every Indian mother, ever)</li>
<li>"World's best storyteller"</li>
<li>"Undefeated carrom champion"</li>
</ul>
<p>It makes them laugh, and then it makes them a little emotional, and then they show it to every visitor for the next six months.</p>

<h2>For Amma</h2>
<p>Mothers carry so much invisible work. A mug that celebrates them, for the one quiet cup of tea they get before the house wakes up, is a small way to say "we see you".</p>
{{maker:wish:mom}}

<h2>For Appa</h2>
<p>Dads can be harder to buy for, because they insist they need nothing. But they'll use the mug you gave them every single day and pretend it's no big deal. (It's a big deal.)</p>
{{maker:wish:dad}}

<h2>For Ajji and Thatha</h2>
<p>Grandparents light up when the grandkids give them something. If you have little ones, let them choose the line, even if it's "Ajji makes the best dosa". Especially if it's that.</p>

<h2>When to give it</h2>
<p>Birthdays and anniversaries, obviously. But the best time might be no occasion at all. A gift that arrives on a random Wednesday, "just because", tells them they were on your mind for no reason. That's the one they remember.</p>
<p>Our mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "housewarming-gifts-not-another-plant",
  title: "Housewarming Gifts That Aren't Another Plant",
  desc: "Thoughtful housewarming gift ideas for India: personalised mugs for the new home, wall art and framed photos, and what to write for a griha pravesh.",
  date: "2026-12-11",
  coverImg: "/images/cover-housewarming-gifts-not-another-plant.jpg",
  excerpt: "They've moved. They're exhausted. They already have six plants. Here's what to bring instead.",
  body: `
<p>There's a moment, after the boxes are unpacked and the griha pravesh pooja is done, when a new house starts to feel like a home. It's usually when the small personal things go up: the photos, the mugs on the counter, the art on the walls.</p>
<p>A good housewarming gift helps that moment along. Here are some ideas that aren't another money plant.</p>

<h2>Matching mugs for the new kitchen</h2>
<p>A new home means a new kitchen, and someone's first cup of chai there. A pair of mugs with both their names, or "Home Sweet Home" and the year they moved in, becomes part of their everyday routine from day one.</p>
{{maker:name}}

<h2>Something for the walls</h2>
<p>Empty walls are the giveaway of a new home. Most people take months, sometimes years, to put anything up because choosing art is hard. Help them along.</p>
<p>A framed photo of a moment they love (their wedding, their first trip, their kids at the beach) is one of the most personal housewarming gifts you can give, and it instantly makes a room feel lived-in.</p>
{{maker:wallart}}

<h2>For the friend who moved cities</h2>
<p>When a friend moves away for a new job, a housewarming gift is also a little bit of a goodbye. Something with an inside joke, or the name of the city you both grew up in, reminds them where they came from.</p>
{{maker:wish:best-friend}}

<h2>For the family that just got a pet too</h2>
<p>New house, new dog: it happens more often than you'd think. A mug with the pet's portrait is a welcome gift for the whole family.</p>
{{product:mug-custom}}

<h2>What to write</h2>
<ul>
<li>"Home Sweet Home. Est. 2027."</li>
<li>"The Sharmas. New address, same chaos."</li>
<li>"May this home always be full of laughter (and snacks)."</li>
<li>Their new house name, if it has one.</li>
</ul>

<h2>Timing</h2>
<p>You don't have to give it on the day. A gift that arrives a week after they've moved in, when the excitement has worn off and the tiredness has set in, can be even more welcome. Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "how-to-choose-wall-art-indian-home",
  title: "How to Choose Wall Art for an Indian Home: Sizes, Frames and Where to Hang",
  desc: "A simple guide to choosing wall art and framed photos for Indian homes: what size to pick, how high to hang it, frame colours, and making a gallery wall.",
  date: "2026-12-11",
  coverImg: "/images/cover-how-to-choose-wall-art-indian-home.jpg",
  excerpt: "Most of us leave our walls bare for years because choosing art feels hard. It doesn't have to be. Here's a simple way to start.",
  body: `
<p>Walk into most Indian homes and you'll find the same story: a beautiful sofa, a carefully chosen rug, and walls that are almost completely bare. Maybe a calendar. Maybe a pooja photo. Maybe a single painting from a relative.</p>
<p>It's not that we don't care. It's that choosing wall art feels oddly high-stakes. What if it's the wrong size? What if it looks strange? So we put it off, for years.</p>
<p>Here's a simple way to get past that.</p>

<h2>Start with one wall</h2>
<p>Don't try to do the whole house. Pick the wall you look at most: usually the one behind the sofa, or the one you see first when you walk in. Get that one right, and the rest follow.</p>

<h2>Getting the size right</h2>
<p>The most common mistake is going too small. A single small frame on a big wall looks lost. A rough rule:</p>
<ul>
<li><strong>Above a sofa:</strong> the art (or group of frames) should be about two-thirds the width of the sofa.</li>
<li><strong>On an empty wall:</strong> go bigger than feels comfortable. 18×24 inches or larger for a single piece.</li>
<li><strong>Beside a bed or a desk:</strong> smaller frames work, like 8×10 or A4, in pairs or threes.</li>
</ul>

<h2>How high to hang it</h2>
<p>Hang it so the middle of the art is at about eye level, roughly 57 to 60 inches from the floor. Above furniture, leave a gap of 6 to 10 inches between the top of the sofa or console and the bottom of the frame. Most people hang art too high. Bring it down.</p>

<h2>Choosing frame colours</h2>
<ul>
<li><strong>Black:</strong> sharp and modern. Works with almost any photo.</li>
<li><strong>White:</strong> light and airy, great for bright rooms and pastel walls.</li>
<li><strong>Natural wood:</strong> warm and homely, lovely with Indian interiors and wooden furniture.</li>
</ul>
<p>A white border (called a mount or mat) inside the frame makes even a phone photo look like it belongs in a gallery.</p>

<h2>The gallery wall</h2>
<p>A group of frames together, a "gallery wall", is the easiest way to make a big impact. Mix one or two bigger photos with smaller ones. Keep the gaps between frames the same (about 2 to 3 inches). Lay them out on the floor first, then take a photo and copy it onto the wall.</p>

<h2>What to put in the frames</h2>
<p>Here's the secret: the best wall art is personal. Your wedding. Your parents when they were young. Your kids covered in Holi colours. The beach from that one trip. Your dog, looking majestic for once.</p>
<p>A good photo, printed well and framed properly, will mean more to you than any painting from a store.</p>
{{maker:wallart}}

<h2>One last tip</h2>
<p>Keep art away from direct sunlight, which fades prints over time, and away from the kitchen, where steam and oil get everywhere. Living rooms, bedrooms and corridors are perfect.</p>
`
},
{
  slug: "thank-you-gifts-teachers-house-help-doctors",
  title: "Thank-You Gifts for Teachers, House Help and the People Who Make Life Easier",
  desc: "Meaningful thank-you gift ideas for teachers, house help, drivers, doctors and mentors in India, with what to write and how to give it gracefully.",
  date: "2026-12-11",
  coverImg: "/images/cover-thank-you-gifts-teachers-house-help-doctors.jpg",
  excerpt: "Some people quietly hold our lives together. A small thank-you, said properly, means more than they'll ever tell you.",
  body: `
<p>Think about the people who make your life work. The teacher who stayed back to explain fractions one more time. The didi who has looked after your kids like her own for eight years. The driver who's never once been late. The doctor who picked up the phone at midnight.</p>
<p>We thank them in passing, all the time. But a proper thank-you, the kind they can hold, is rare. And it means a lot.</p>

<h2>For teachers</h2>
<p>Teachers get a lot of chocolates on Teachers' Day. What they rarely get is something personal from a student who noticed them. A mug with "Thank you for believing in me" or the teacher's name, chosen by the child, sits on a staffroom desk for years.</p>
<p>Let your kid choose the words. Their spelling, their idea. Teachers love that more than anything polished.</p>
{{maker:wish:thank-you}}

<h2>For house help and caregivers</h2>
<p>The people who work in our homes are often the most under-thanked. A gift for them should feel respectful, never like charity. Something useful, personal, and given with a few genuine words face to face.</p>
<p>A mug with their name, for their own tea break, says "you matter in this house".</p>
{{maker:name}}

<h2>For doctors and nurses</h2>
<p>If a doctor or nurse got your family through something hard, a thank-you gift with a short note is something they'll keep. Many hospitals don't allow expensive gifts, so something small and personal is ideal.</p>

<h2>For mentors and first bosses</h2>
<p>The person who gave you your first break, taught you how to write an email, or covered for you when you messed up. When you move on, a thank-you gift with a line about what they taught you is the kind of thing that ends up on their office shelf.</p>

<h2>What to write</h2>
<ul>
<li>"Thank you for everything you do for our family."</li>
<li>"You made maths make sense. Thank you, Ma'am."</li>
<li>"For all the times you said 'don't worry, I'll handle it'."</li>
<li>"Best teacher ever. Love, Aarav (Class 4B)"</li>
</ul>

<h2>How to give it</h2>
<p>Hand it over yourself if you can, and say why. Two sentences, eye to eye. That's the real gift. The mug just helps them remember it.</p>
<p>Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "gifts-for-your-best-friend",
  title: "Gifts for Your Best Friend That Only the Two of You Will Understand",
  desc: "Best friend gift ideas for birthdays, Friendship Day and goodbyes: inside-joke mugs, phone cases, and what to write for your bestie.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-your-best-friend.jpg",
  excerpt: "Your best friend has seen you at your worst and stayed anyway. They deserve better than a random gift card.",
  body: `
<p>A best friend is the person you text "you up?" at 2am and they reply in under a minute. The one who knows your mother's number by heart. The one who has seen every bad haircut, every heartbreak, every questionable decision you made in college, and still picks up when you call.</p>
<p>You can't buy something that matches that. But you can get close by giving them something only the two of you would understand.</p>

<h2>The inside joke is the gift</h2>
<p>Every friendship has a language. The nickname from Class 7. The phrase from that disastrous trip to Goa. The thing the canteen uncle used to say. Put one of those on something they'll use every day, and you've given them a tiny daily reminder of you.</p>
{{maker:wish:best-friend}}

<h2>For the friend who moved away</h2>
<p>Friendships change when someone moves cities or countries for work or studies. A gift that arrives at their new place says "I haven't forgotten". Write something that sounds like your usual conversations: "Still your emergency contact" or "Call me, idiot."</p>

<h2>For the always-on-their-phone friend</h2>
<p>Which is every friend. A phone case with a design that's very "them" is a gift they'll see a hundred times a day. Just get their exact phone model first, ideally without them suspecting anything.</p>
{{maker:cases}}

<h2>For the friend who loves their pet more than you</h2>
<p>Don't take it personally. Just put the pet on a mug. You'll be forgiven for everything.</p>
{{product:mug-custom}}

<h2>Guy friends, girl friends, it doesn't matter</h2>
<p>People overthink this. Your guy best friend will love a funny mug with your shared joke just as much as anyone else. The rule is the same for everyone: make it personal, make it sound like you, and don't make it too serious unless the moment calls for it.</p>

<h2>What to write</h2>
<ul>
<li>"Partners in crime since 2012."</li>
<li>"You're the Chandler to my Joey."</li>
<li>"Thanks for not telling anyone about [redacted]."</li>
<li>"Friends who remember your chai order are forever."</li>
<li>"If found, return to [your name]."</li>
</ul>

<h2>When to give it</h2>
<p>Birthday, Friendship Day, a farewell, or just a random Tuesday when they've had a rough week. The random ones hit hardest.</p>
<p>Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "gifts-for-her-from-him",
  title: "Gifts for Her: Ideas for Girlfriends, Wives, Sisters and Friends (From the Guys)",
  desc: "Gift ideas for her from a guy: thoughtful, personal gifts for your girlfriend, wife, sister or best friend, with what to write and what to avoid.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-her-from-him.jpg",
  excerpt: "Guys, we've all panic-bought something at the last minute. Here's how to get it right without overthinking it.",
  body: `
<p>Let's be honest. A lot of us guys are not natural gift-givers. We wait until the last minute, we panic, and we end up with something generic that says "I tried" more than "I know you".</p>
<p>The good news: getting it right is simpler than it looks. It's not about spending more. It's about listening a little.</p>

<h2>The one rule: show you were paying attention</h2>
<p>She mentioned something she loved, weeks ago, in passing. A song. A place. A thing her grandmother used to say. Remembering that and turning it into a gift is worth more than anything expensive. It proves you were listening when it didn't seem to matter.</p>

<h2>For a girlfriend</h2>
<p>Early on, keep it sweet, not overwhelming. A mug with a line that's specific to you two (a nickname, the date you met, a joke from your first date) is personal without being too much.</p>
{{maker:wish:love}}

<h2>For a wife</h2>
<p>After years together, the most meaningful gifts are the ones that look back. A framed photo from your wedding or your first trip, or a mug with "Still choosing you, every day" for her morning coffee. Then say it out loud, too.</p>
{{maker:wallart}}

<h2>For a sister</h2>
<p>Sisters can be fiercely protective and endlessly annoying in equal measure. A funny, personal gift with your shared childhood joke works perfectly. Bonus points for Raksha Bandhan, when she's expecting cash and gets something thoughtful instead.</p>
{{maker:wish:best-friend}}

<h2>For a friend who's a girl</h2>
<p>Same rules as any friend: inside joke, something she'll use, nothing awkward. If she's a dog or cat person, her pet's face on a mug is foolproof.</p>
{{product:mug-custom}}

<h2>What to avoid</h2>
<ul>
<li>Anything with a size (clothes, rings) unless you're absolutely sure.</li>
<li>Generic beauty kits that say "I didn't know what else to get".</li>
<li>Gifts that are secretly for you.</li>
</ul>

<h2>What to write</h2>
<ul>
<li>"For my favourite person, on her favourite day."</li>
<li>"Thanks for putting up with me. Seriously."</li>
<li>"You make ordinary days feel special."</li>
<li>Her nickname, big and bold.</li>
</ul>
<p>Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. Order a week ahead and you'll never be the guy who forgot.</p>
`
},
{
  slug: "gifts-for-him-from-her",
  title: "Gifts for Him: Ideas for Boyfriends, Husbands, Brothers and Friends",
  desc: "Gift ideas for him: personal, useful gifts for your boyfriend, husband, brother or best friend who says he doesn't need anything.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-him-from-her.jpg",
  excerpt: "He says he doesn't need anything. He means it. Here's what to get him anyway.",
  body: `
<p>"I don't need anything." Every man, every birthday, every year. And the frustrating thing is he means it. He'll use the same wallet until it falls apart and the same mug until it chips.</p>
<p>Which is exactly the opening. Men are creatures of habit. Give him something for a habit he already has, make it personal, and it'll be the thing he uses every single day.</p>

<h2>Think about his routine</h2>
<p>Morning coffee or chai? Mug. Always on his phone? Phone case. Desk job? Something for his desk. Find the thing he does without thinking, and upgrade it with something that's clearly from you.</p>

<h2>For a boyfriend</h2>
<p>A mug with a line only he'll understand. Your nickname for him. The name of the restaurant from your first date. "My favourite distraction." He'll pretend to be cool about it and then use it every day.</p>
{{maker:wish:love}}

<h2>For a husband</h2>
<p>After years of birthdays, the gifts that stand out are the ones that make him laugh or remember. "World's okayest husband" on a mug. A framed photo of the two of you from before the kids. The day you met, in a nice font.</p>
{{maker:name}}

<h2>For a brother</h2>
<p>Brothers communicate mostly through insults and memes. Lean into it. A funny mug with your sibling joke, or "Mom's favourite (allegedly)", is perfect. For Bhai Dooj or his birthday, it beats another shirt.</p>
{{maker:wish:best-friend}}

<h2>For the guy who loves his dog</h2>
<p>If he has a dog, you're done. A portrait of the dog on his mug or phone case is guaranteed to get a reaction from even the most "I don't need anything" man.</p>
{{product:mug-custom}}
{{product:case-custom}}

<h2>For a dad</h2>
<p>Dads deserve their own list, so we wrote one: <a href="gifts-for-amma-appa-ajji-paati.html">gifts for Amma, Appa, Ajji and Paati</a>.</p>

<h2>What to write</h2>
<ul>
<li>"Coffee first. Talk later."</li>
<li>"My person."</li>
<li>"Best brother. Most annoying too."</li>
<li>"Bruno's dad. Also mine, sometimes."</li>
</ul>
<p>Our personalised mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "gifts-for-teenagers-india",
  title: "Gifts for Teenagers That Won't Get an Eye-Roll",
  desc: "Gift ideas for teenagers in India: phone cases, personalised mugs with their name or initial, and how to choose something a 13 to 19 year old will actually like.",
  date: "2026-12-11",
  coverImg: "/images/cover-gifts-for-teenagers-india.jpg",
  excerpt: "Buying for a teenager is a minefield. Here's how to get something they'll actually use (and maybe even thank you for).",
  body: `
<p>Buying a gift for a teenager is one of life's great challenges. Get it slightly wrong and you'll receive a polite "thanks" and a look that says everything. Get it right and they'll use it every day, while still pretending they don't care.</p>
<p>Here's what works, whether you're a parent, an aunt, an uncle or an older cousin.</p>

<h2>Rule one: it's about who they want to be</h2>
<p>Teenagers are figuring out their identity. The best gifts quietly support that. Something that reflects their taste, their sense of humour, or their name, without feeling like a parent chose it.</p>

<h2>A phone case: the safest bet</h2>
<p>Their phone is the most important object in their life. A case is something they see and show off constantly. Pick a design that matches their vibe: cute, aesthetic, funny or minimal.</p>
<p>The one non-negotiable: get their exact phone model. Ask a parent, a sibling, or casually check next time they put the phone down.</p>
{{maker:cases}}

<h2>Their name or initial, done well</h2>
<p>Teens love things that are theirs. A mug with their initial or name in a good-looking design, for hot chocolate or late-night study coffee, feels grown-up in the right way.</p>
{{maker:initials}}

<h2>For the animal-obsessed teen</h2>
<p>Many teens are deeply attached to the family pet (sometimes more than to the family). A portrait of the dog or cat on their own mug is a gift that gets a genuine reaction.</p>
{{product:mug-custom}}

<h2>For exams, results and big moments</h2>
<p>Board exams are stressful. A small "you've got this" gift before exams, or a "so proud of you" after results, means a lot, even if they act like it doesn't. Keep the message short and encouraging, not a lecture.</p>
{{maker:wish:congratulations}}

<h2>What to avoid</h2>
<ul>
<li>Anything that looks like it's for a kid.</li>
<li>Educational gifts disguised as fun ones. They will know.</li>
<li>Embarrassing baby nicknames in big letters. Save those for when they're 30.</li>
</ul>

<h2>What to write</h2>
<ul>
<li>Just their name or initial. Clean and cool.</li>
<li>"You've got this."</li>
<li>"Main character energy."</li>
<li>"Proud of you. Always."</li>
</ul>
<p>Everything is made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "affordable-meaningful-gifts-under-500",
  title: "Affordable, Meaningful Gifts Under ₹500 (Because It's Really the Thought)",
  desc: "Thoughtful gifts under ₹500 in India for friends, colleagues, family and Secret Santa: personalised and funny mugs, and how to make a small gift feel big.",
  date: "2026-12-11",
  coverImg: "/images/cover-affordable-meaningful-gifts-under-500.jpg",
  excerpt: "A small budget doesn't mean a small gift. Here's how to give something that feels like a lot more than it cost.",
  body: `
<p>There's a myth that meaningful gifts are expensive. They're not. Some of the most loved gifts people own cost very little. What made them special was that someone thought about them specifically.</p>
<p>Here's how to make a small budget go a long way.</p>

<h2>Spend the effort, not the money</h2>
<p>A ₹2,000 gift chosen in a hurry will always lose to a small gift that clearly took thought. The thought is the expensive part. A personal message, an inside joke, the right name in the right place: that's what makes a small gift feel big.</p>

<h2>Personalised mugs: the everyday gift</h2>
<p>A mug is used every day, sits somewhere visible, and lasts for years. Add a name or a short line and it stops being "a mug" and becomes "the mug you gave me". Our ready-designed mugs are ₹449 at regular price, and often less during a sale.</p>
{{maker:wish}}

<h2>Funny mugs for colleagues and Secret Santa</h2>
<p>When you don't know someone well, humour is your friend. A funny mug is safe, useful and always gets a laugh in the office.</p>
{{product:mug-dear-santa-i-can-explain-mug}}
{{product:mug-the-dog-did-it-the-cat-did-it-mug}}

<h2>For the pet lover</h2>
<p>A pet-themed mug is an easy win for anyone who's obsessed with their dog or cat (which is half of everyone).</p>
{{product:mug-life-is-better-with-dogs-mug}}

<h2>Make it feel bigger</h2>
<ul>
<li><strong>Add a handwritten note.</strong> Two lines. This is the part they'll keep.</li>
<li><strong>Wrap it yourself.</strong> Newspaper and string looks charming, not cheap.</li>
<li><strong>Give it in person</strong> if you can, and say why you chose it.</li>
<li><strong>Add something small inside the mug:</strong> their favourite chocolate, a tea bag, a packet of filter coffee.</li>
</ul>

<h2>Who it works for</h2>
<p>Colleagues, Secret Santa, a friend's birthday, a teacher, a neighbour who helped you out, your house help, a cousin. Basically anyone you want to say "I thought of you" to without making it awkward.</p>

<p>Our mugs are made to order and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. Prices can change, so check the product page for today's price.</p>
`
},
{
  slug: "custom-phone-case-guide-india",
  title: "Custom Phone Cases: Get the Model Right and Design Around the Camera",
  desc: "Before you order a personalised phone case: how to find the exact phone model in 20 seconds, the mix-ups that cause most wrong orders, and where to place a photo or name so the camera and your hand don't hide it.",
  date: "2026-12-17",
  cover: "case-custom",
  excerpt: "Most disappointing custom cases go wrong in the same two places: the wrong model, and a face hiding behind the camera. Here's how to avoid both.",
  body: `
<p>A personalised phone case is one of the few gifts someone carries everywhere. It's on the table at dinner, in their hand on the metro, face-up on their desk all day. That's exactly why the small mistakes hurt. A case that doesn't fit goes straight into a drawer. A case where the dog's face sits behind the camera lens is a little sad every time they look at it.</p>
<p>Both are easy to avoid if you know where to look.</p>

<h2>Step one: find the exact model (it takes 20 seconds)</h2>
<p>"iPhone 15" is not enough. The 15, 15 Plus, 15 Pro and 15 Pro Max are four different sizes with four different camera layouts. A case for one will not fit another, even though they share a number.</p>
<ul>
<li><strong>iPhone:</strong> Settings → General → About → Model Name.</li>
<li><strong>Samsung Galaxy:</strong> Settings → About phone. The name is at the top.</li>
<li><strong>OnePlus:</strong> Settings → About device.</li>
</ul>
<p>Take a screenshot of that screen and keep it. You'll want it again when you order.</p>

<h2>The mix-ups we see most often</h2>
<ul>
<li><strong>Pro vs Pro Max.</strong> People know they have "the big one" or "the Pro". Pro Max is the larger phone. If the phone is noticeably bigger than a friend's Pro, it's a Pro Max.</li>
<li><strong>Plus vs Pro Max.</strong> Same rough size, different camera. Plus has two camera lenses. Pro Max has three.</li>
<li><strong>Galaxy S24 vs S24+ vs S24 Ultra.</strong> Three different phones. Our Samsung cases are for the exact names in the list (Galaxy S25, S24, S23 and S22 Ultra), so a plain "S24" case won't fit an S24 Ultra.</li>
<li><strong>OnePlus 12 vs 12R.</strong> They look alike from a distance and are different sizes.</li>
<li><strong>Last year's phone.</strong> Many people upgraded in September and still say the old model out of habit.</li>
</ul>

<h2>Buying for someone without spoiling the surprise</h2>
<p>This is where most gift orders go wrong, because you can't exactly ask. A few things that work:</p>
<ul>
<li><strong>Count the cameras.</strong> On iPhones, two lenses in a diagonal or a line means a base or Plus model. Three lenses in a square means Pro or Pro Max. Then compare the size with your own phone.</li>
<li><strong>Ask someone they live with.</strong> A sibling or roommate can check Settings in ten seconds while they're in the shower.</li>
<li><strong>Use a cover story.</strong> "Is that the new one? My cousin is thinking of buying it" gets you the model name without a second thought.</li>
<li><strong>Look at the old box.</strong> Phone boxes usually live in a cupboard for years. The model is printed on the side.</li>
</ul>
<p>If you're still not sure, wait a day and find out. A wrong model can't be fixed later, because each case is printed for one phone.</p>

<h2>Where to put the photo or name</h2>
<p>Think of the back of a phone as three zones.</p>
<ul>
<li><strong>The top third</strong> belongs to the camera. On Pro models the camera block covers a big part of the top-left. Anything there gets cut around or hidden.</li>
<li><strong>The bottom third</strong> is where fingers go. Hold your phone normally and look at where your hand sits. That part of the design is mostly seen by other people, not by the owner.</li>
<li><strong>The middle band</strong> is the part everyone actually sees. Faces, eyes and names belong here.</li>
</ul>
<p>When you upload a photo for our pet case, check the preview on the exact model you picked. The camera cut-out is different on each phone, so a photo that sits perfectly on one can lose an ear on another.</p>
{{product:case-custom}}

<h2>Choosing a photo that survives the shape</h2>
<p>A phone is tall and narrow, about twice as tall as it is wide. A wide photo has to be cropped hard to fit, and a group photo of six people ends up as six tiny faces. What works:</p>
<ul>
<li><strong>One subject, maybe two.</strong> One dog, one cat, or two pets cuddled close together.</li>
<li><strong>A vertical photo, or one with lots of space around the subject</strong>, so the crop has room to work.</li>
<li><strong>Bright, daylight photos.</strong> Print usually looks a little darker than the same photo on a bright phone screen, so a photo that already looks dim will look dimmer.</li>
<li><strong>The original file</strong>, not a WhatsApp forward or a screenshot. Forwarded photos are compressed and can look soft when printed this large.</li>
</ul>

<h2>When a ready-made design is the better gift</h2>
<p>Personalised isn't always the right answer. If someone already has a phone case with their pet on it, or they change their style often, a design they'd pick for themselves can be the more thoughtful choice. We have dozens of glass case designs, all made for the exact model you choose, from Christmas prints to dogs in sweaters.</p>
{{maker:cases}}

<h2>A quick checklist before you press Buy</h2>
<ol>
<li>Exact model checked in Settings, not guessed.</li>
<li>Preview checked on that model: the face isn't behind the camera.</li>
<li>Name spelled the way they spell it (Lakshmi, Laxmi and Lakshmy are three different people).</li>
<li>The photo is the original, bright and sharp.</li>
<li>Your delivery address is in Bengaluru, Chennai, Mumbai, Hyderabad or Kochi, and you've allowed 4 to 9 days.</li>
</ol>
<p>That's it. The whole order takes a couple of minutes once you have the right model and a good photo.</p>
`
},
{
  slug: "what-to-write-on-a-personalised-mug",
  title: "What to Write on a Personalised Mug: Lines That Don't Sound Like a Greeting Card",
  desc: "How to write the words for a custom mug so they actually mean something: how long a line should be, the formula that works for any relationship, and real examples for parents, partners, friends, colleagues and teachers.",
  date: "2026-12-17",
  coverImg: "/images/cover-what-to-write-on-a-personalised-mug.jpg",
  excerpt: "“World's best dad” is on a million mugs. The line they'll remember is the one only you could have written. Here's how to find it.",
  body: `
<p>The mug is the easy part. The words are where most people get stuck, stare at the box for ten minutes, and end up typing "Happy Birthday!!" because the delivery date is close.</p>
<p>Here's the thing: the person will read this line every single morning, half-awake, holding their coffee. It doesn't need to be clever or poetic. It needs to sound like you.</p>

<h2>The one rule: specific beats sweet</h2>
<p>"Best mom in the world" is sweet. "Still the best rasam in Chennai" is specific. The first one could be from anyone. The second one could only be from her child, and she knows it the moment she reads it.</p>
<p>To find your line, finish one of these sentences about the person:</p>
<ul>
<li>"They're the only person who..."</li>
<li>"Whenever I'm with them, we always end up..."</li>
<li>"The thing they say that everyone in the family copies is..."</li>
<li>"The first thing I think of when I picture them is..."</li>
</ul>
<p>Whatever comes out, cut it down to the shortest version that still makes you smile. That's your line.</p>

<h2>How long should it be?</h2>
<p>Shorter than you think. A mug is read in a glance. One idea, one line. As a guide:</p>
<ul>
<li><strong>A name</strong> looks best at 3 to 10 letters. Long names are fine, but a short form they actually use ("Kutty", "Appu", "Chinnu") often feels more personal than the full name. Our name mug takes up to 14 characters.</li>
<li><strong>A line under a nickname</strong> works best at 3 to 6 words. On the family mug the line can be up to 32 characters, about the length of "Best filter coffee in town".</li>
<li><strong>A wish or message</strong> can be longer, up to 100 to 120 characters, but you'll notice the best ones still stop at one sentence.</li>
</ul>
<p>If you've written two sentences, read them both out loud and keep the one that sounds more like you.</p>

<h2>Lines for parents and grandparents</h2>
<p>Parents rarely get thanked for the specific things. That's what makes these land.</p>
<ul>
<li>"Still the best rasam in Chennai"</li>
<li>"Chief Worrier, Since 1989"</li>
<li>"Have you eaten? (Yes, Amma.)"</li>
<li>"Appa's Morning Filter Coffee. Do Not Touch."</li>
<li>"Ajji's stories &gt; Netflix"</li>
<li>"Thank you for every early-morning school bus"</li>
</ul>
<p>The family mug is made for this: what you call them (Amma, Nani, Paati, Ajji, Appa) plus the one line they're known for.</p>
{{maker:family}}

<h2>Lines for a partner</h2>
<p>Skip "I love you", they know. Reach for something from your history instead.</p>
<ul>
<li>"Still my favourite person to do nothing with"</li>
<li>"Since that rainy evening at Koshy's"</li>
<li>"5 minutes = 40 minutes. I love you anyway."</li>
<li>"My best decision was swiping right"</li>
<li>"Our first flat. Our first mug."</li>
</ul>

<h2>Lines for friends</h2>
<p>Friendships run on inside jokes, so use one. It's fine if nobody else understands it. That's the point.</p>
<ul>
<li>"Partners in crime since Class 7"</li>
<li>"Hostel Room 214 Alumni"</li>
<li>"One more chai and then we'll go"</li>
<li>"My therapist, unpaid"</li>
<li>"Plan cancelled? Perfect."</li>
</ul>
{{maker:name}}

<h2>Lines for colleagues, managers and teachers</h2>
<p>Keep it warm, but something they'd happily put on a desk in front of everyone.</p>
<ul>
<li>"Thank you for answering my 'quick question' 300 times"</li>
<li>"Best manager. Fewest pointless meetings."</li>
<li>"You made Mondays bearable"</li>
<li>"Thank you for believing in us, Ma'am"</li>
<li>"Class of 2026's favourite teacher"</li>
</ul>

<h2>Lines for an occasion</h2>
<p>For a birthday, anniversary, Diwali, Christmas or a new home, mention the occasion but add one detail only you'd know:</p>
<ul>
<li>"Happy 60th, Appa. Still beating us at carrom."</li>
<li>"10 years, 2 cities, 1 very spoilt dog"</li>
<li>"First Diwali in the new home"</li>
<li>"Merry Christmas from your favourite niece"</li>
</ul>
<p>Send a Wish has a page for each occasion, with a matching line-art pattern around your words.</p>
{{maker:wish}}

<h2>Before you order: three checks</h2>
<ol>
<li><strong>Spelling.</strong> Read the name letter by letter. Ask a family member how they spell it if you're unsure. A printed typo can't be fixed.</li>
<li><strong>Would they be happy if someone else read it?</strong> Mugs end up in offices and on the table when guests come over. Private jokes are great; embarrassing ones are better said in person.</li>
<li><strong>Read it in the preview, not just the text box.</strong> Words feel different on the mug. If it looks crowded, cut a word.</li>
</ol>
<p>Every mug is printed for you and delivered in 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. The words are yours. We just put them where they'll be seen every morning.</p>
`
},
{
  slug: "pet-photo-tips-custom-mug-case",
  title: "How to Choose a Pet Photo That Looks Like Them on a Mug or Phone Case",
  desc: "Practical tips for picking or taking a pet photo for a custom mug or phone case: light, angle, fur colour, background, two pets in one photo, and how to make a photo of a pet who's passed away work.",
  date: "2026-12-17",
  coverImg: "/images/cover-pet-photo-tips-custom-mug-case.jpg",
  excerpt: "You have 4,000 photos of your dog on your phone. About six of them will print beautifully. Here's how to find them, or take a better one in five minutes.",
  body: `
<p>Every pet parent has the same camera roll: hundreds of blurry tails, a nose pressed into the lens, and one sleepy photo on the sofa that somehow looks like a painting. That last one is your mug.</p>
<p>A good pet photo for printing isn't about the best camera. It's about a few things you can check in a minute.</p>

<h2>What makes a pet photo print well</h2>
<ul>
<li><strong>The eyes are sharp.</strong> Zoom in on the eyes. If they're crisp, the photo will feel alive even if the ears are a little soft. If the eyes are blurry, skip it, however cute the pose.</li>
<li><strong>The face fills a good part of the frame.</strong> A dog that's a small shape on a big lawn turns into a smudge once it's cropped. Head and shoulders, or the whole pet close up, works best.</li>
<li><strong>Daylight, not flash.</strong> Flash flattens fur and gives pets glowing green or white eyes. Light from a window is the best light you have.</li>
<li><strong>Eye level.</strong> Photos taken from standing height make pets look small and far away. Crouch down to their level and they suddenly look like themselves.</li>
<li><strong>The original photo.</strong> Pick it from your camera roll, not from a WhatsApp chat, Instagram or a screenshot. Those copies are compressed and lose the fine fur detail.</li>
</ul>

<h2>Fur colour changes everything</h2>
<p>This is the part most people don't think about, and it's the most common reason a print disappoints.</p>
<ul>
<li><strong>Black dogs and cats</strong> lose detail in dark photos. Choose a bright photo, ideally near a window, where you can see the shine on the fur and the shape of the face. A black Lab on a dark sofa becomes a black shape.</li>
<li><strong>White and cream pets</strong> have the opposite problem. In harsh sunlight the fur turns into a flat white patch. Soft shade or indoor daylight keeps the texture.</li>
<li><strong>Indies and mixed coats</strong> usually photograph beautifully. Just make sure the background isn't the same colour as the fur, like a brown dog on a brown floor.</li>
</ul>

<h2>Take a new photo in five minutes</h2>
<p>If nothing in your camera roll passes the test, this works with almost any pet:</p>
<ol>
<li>Pick the brightest room in the morning. Sit your pet near the window, with the window beside them, not behind them.</li>
<li>Get down to their eye level. Sit on the floor.</li>
<li>Hold a treat right above your phone's camera. Their eyes follow the treat, so they look straight into the lens.</li>
<li>Make a small, strange noise (a squeak, a click, "chicken?"). The head tilt you get is the photo.</li>
<li>Take twenty photos in a row. One of them will be the one.</li>
</ol>
<p>Cats need a different approach: wait until they're settled and sleepy, sit nearby for a few minutes so they ignore you, then take the photo without moving much.</p>

<h2>Two pets in one photo</h2>
<p>It's lovely when it works, and it's harder than it looks. Both faces need to be sharp and close together. If one is looking away or much further back, it'll look like the second pet was an afterthought. Two separate gifts, one for each, can be the kinder option for a pet parent with a strong opinion about who's the favourite.</p>

<h2>Photos of a pet who has passed away</h2>
<p>This is one of the most meaningful gifts there is, and often the only photos left are old, small or not quite sharp. A few things help:</p>
<ul>
<li>Look beyond your own phone. Family members, the old WhatsApp group, the vet's records, an old Facebook album. Someone usually has a better photo.</li>
<li>If the best photo is a printed one, photograph it flat in daylight from directly above, so there's no glare.</li>
<li>Choose the photo that feels most like them, even if it's not the sharpest. A soft photo with the right expression means more than a sharp one that doesn't.</li>
<li>Check the preview carefully before ordering and be honest with yourself about how it looks.</li>
</ul>

<h2>Mug or case?</h2>
<p>A mug is the morning ritual: it's what they'll hold every day with their tea or coffee, at home or at their desk. A phone case is the one they show everyone, the "look, this is him" moment at every family function.</p>
<p>With both, you upload the photo, see the design straight away, and order in a couple of minutes.</p>
{{product:mug-custom}}
{{product:case-custom}}

<h2>One last check</h2>
<p>Before you order, look at the preview and ask: if a friend saw this, would they recognise the pet straight away? If yes, it's the right photo. Delivery takes 4 to 9 days to Bengaluru, Chennai, Mumbai, Hyderabad and Kochi.</p>
`
},
{
  slug: "personalised-mug-or-phone-case",
  title: "Personalised Mug or Phone Case? How to Choose the Right Gift for Them",
  desc: "A personalised mug and a custom phone case say different things and live very different lives. How to choose between them based on the person's routine, their phone, the occasion and how long you want the gift to last.",
  date: "2026-12-17",
  coverImg: "/images/cover-personalised-mug-or-phone-case.jpg",
  excerpt: "One sits quietly at home and gets used every morning. The other goes everywhere and gets shown off. Pick the one that fits the person's day.",
  body: `
<p>Both are personal. Both can carry a name, a photo or a line only you'd think of. But they work in completely different parts of someone's life, and once you see that, the choice usually makes itself.</p>

<h2>Think about where the gift will live</h2>
<p><strong>A mug is private.</strong> It lives on a kitchen shelf or a desk. It's part of a ritual: the first coffee, the evening chai, the cup they hold on a long call. Mostly, the only person who sees it every day is them. That makes it right for words that are a little more personal, a little softer.</p>
<p><strong>A phone case is public.</strong> It's on the table at every lunch, in every selfie mirror, in their hand while they wait for an auto. Other people see it far more than they do. That makes it right for something they're proud to show: their dog, a design they love, a name they want on display.</p>

<h2>Choose a mug when...</h2>
<ul>
<li><strong>They're a tea or coffee person.</strong> Obvious, but it matters. A mug for someone who doesn't drink hot drinks becomes a pen stand.</li>
<li><strong>They work from home or at the same desk every day.</strong> The mug becomes part of their workday.</li>
<li><strong>You want to say something heartfelt.</strong> A line like "Thank you for every early-morning school bus" belongs on a mug, not on a case.</li>
<li><strong>It's for parents or grandparents.</strong> Many older parents hold on to their phones for years, or use phones that aren't the latest models. A mug always fits.</li>
<li><strong>You don't know their exact phone model</strong> and can't find out without ruining the surprise.</li>
<li><strong>You want it to last.</strong> People keep a mug they love for years. It's used in the same kitchen long after the phone has changed.</li>
</ul>
{{maker:family}}

<h2>Choose a phone case when...</h2>
<ul>
<li><strong>They're attached to their pet</strong> and show photos of them to anyone who'll look. Their pet on the back of their phone is something they'll show off for months.</li>
<li><strong>They're young and the phone is part of how they present themselves.</strong> For teenagers and college students, a case says something about who they are.</li>
<li><strong>They travel or live in a hostel or PG,</strong> where a mug might break or get borrowed and never returned.</li>
<li><strong>You know their exact model for sure</strong> and they're not about to upgrade.</li>
</ul>
{{product:case-custom}}

<h2>The question most people forget: are they changing phones soon?</h2>
<p>A case only fits one model. If they've been talking about a new phone, if a new iPhone launch is coming in September and they always upgrade, or if their phone is cracked and on its last legs, a case may only get a few months of use. In that case, choose the mug, or wait and gift the case together with the new phone.</p>
<p>The flip side: right after someone buys a new phone is the best moment for a case gift. They need one anyway, and nobody has thought of making it personal yet.</p>

<h2>Check their phone is one we make</h2>
<p>Our cases are made for specific models: iPhone 11 to iPhone 17 Pro Max (plus iPhone XR and iPhone Air), Galaxy S25, S24, S23 and S22 Ultra, and OnePlus 11, 11R, 12 and 12R. If their phone isn't on the list, a mug is the answer.</p>

<h2>By occasion</h2>
<ul>
<li><strong>Birthday:</strong> either. Pick by the person, not the occasion.</li>
<li><strong>Anniversary:</strong> a mug with a line from your story, often one for each of you.</li>
<li><strong>Christmas or Secret Santa:</strong> a ready-made Christmas mug or case is easy, fun and doesn't need a photo.</li>
<li><strong>Thank-you for a teacher, manager or house help:</strong> a mug. It's warm without being too personal, and everyone uses one.</li>
<li><strong>For a friend who just got a puppy:</strong> a pet case. They'll be taking his photo every five minutes anyway.</li>
<li><strong>In memory of a pet:</strong> a mug, often. It's something to hold quietly every morning.</li>
</ul>

<h2>Or give both</h2>
<p>Couples, best friends and siblings sometimes do one of each: a mug for one person and a matching case for the other, with the same pet or the same line. It's a small thing that becomes a running joke.</p>
{{maker:name}}

<h2>Whichever you choose</h2>
<p>Both are made to order. You see the design before you buy, and it reaches Bengaluru, Chennai, Mumbai, Hyderabad or Kochi in 4 to 9 days. Choose the one that fits their day, then spend your time on the words or the photo. That's the part they'll remember.</p>
`
}
,{
  slug: "welcome-kit-for-new-employees-india",
  coverImg: "/images/cover-welcome-kit-for-new-employees-india.jpg",
  title: "Welcome Kit for New Employees in India: What to Include at Every Budget",
  desc: "A practical guide to employee welcome kits (joining kits, onboarding kits, new joinee kits) for Indian companies and startups: what to put in, budgets per person, when to order and how to make it feel personal.",
  date: "2026-12-30",
  excerpt: "Most welcome kits end up in a drawer. Here's how to put together one that people actually use, whether you're hiring two people this month or two hundred.",
  body: `
<p>Every HR team knows the routine. Someone accepts the offer, a laptop gets ordered, an email account gets set up. Then, a day or two before they join, somebody asks: "Are we doing a welcome kit?"</p>
<p>The kit is the first physical thing a new person gets from your company. It arrives before they know where the pantry is or whose name goes with which face. Done well, it says "we were expecting you". Done in a hurry, it says "here is a pen".</p>
<p>A quick note on words: welcome kit, joining kit, onboarding kit and new joinee kit all mean the same thing in India. Use whichever your team already says.</p>

<h2>The one rule: give things they'll use this week</h2>
<p>Look at what's on the desks of people who joined a year ago. The branded keychain is gone. The diary has four pages filled. What's still there is the stuff they use every day: the mug, the bottle, the laptop sleeve.</p>
<p>So before you add anything to the kit, ask one question: will they use this in their first week? If the answer is "maybe", leave it out and spend the money on making one item better.</p>

<h2>What to put in it</h2>
<ul>
<li><strong>A mug with their name on it.</strong> This does more work than anything else in the box. They'll use it daily, it sits on the desk where colleagues see it, and their name on it tells them they were planned for. It also solves the oldest office problem: whose mug is this?</li>
<li><strong>A water bottle.</strong> Useful and visible, especially in offices with long meeting days.</li>
<li><strong>A handwritten note from their manager.</strong> Three lines, signed. It costs nothing and it's the item people keep longest.</li>
<li><strong>A notebook and pen,</strong> if your team actually writes things down. Many don't.</li>
<li><strong>Something about your team:</strong> a printed card with who's who, the Wi-Fi password, where to get lunch, which chai stall the team swears by.</li>
<li><strong>Something small to eat.</strong> Local snacks beat imported chocolate. A box of Mysore pak or banana chips says more about where you are than any brochure.</li>
</ul>
{{maker:welcome}}

<h2>Budgets per person</h2>
<p>Set a budget per head first, then build the kit around it. A rough guide:</p>
<ul>
<li><strong>Lean (under ₹1,000):</strong> a name mug, a handwritten note and a snack. For startups hiring every month, this covers what matters and is easy to repeat.</li>
<li><strong>Standard (₹1,000 to ₹2,500):</strong> add a good bottle and a notebook, packed together in a simple box.</li>
<li><strong>Generous (₹2,500 and up):</strong> add a laptop sleeve, a backpack or a desk plant. Spend the extra on quality, not more items.</li>
</ul>
<p>Whatever the budget, the personal pieces (the name on the mug, the note) matter more than the number of things in the box.</p>

<h2>Make it personal without making it complicated</h2>
<p>Personal doesn't mean a custom hamper per person. It means one or two details that are clearly about them:</p>
<ul>
<li>Their name on the mug, spelled the way they spell it. Check the offer letter, not the email signature.</li>
<li>A line from the team under the name. "Welcome to the team" works. "Fuel for your first sprint" is better for an engineering team. Our list of <a href="/blog/what-to-write-on-a-new-joinee-mug.html">lines for a new joinee mug</a> has forty more.</li>
<li>Your logo, so the kit still looks like it came from the company.</li>
</ul>

<h2>When to order</h2>
<p>Order about 10 days before the joining date. That gives you time to check a preview, fix a spelling and still have the kit waiting on the desk on day one.</p>
<p>Hiring in India has a rhythm, so plan the big batches early:</p>
<ul>
<li><strong>April:</strong> the new financial year brings fresh budgets and a wave of joiners.</li>
<li><strong>June to August:</strong> campus hires and interns join in batches.</li>
<li><strong>The rest of the year:</strong> steady lateral hiring, often a few people a month. This is where ordering with no minimum helps, because you only make what you need.</li>
</ul>

<h2>Remote and hybrid joiners</h2>
<p>For people who won't be in the office on day one, ship the kit to their home. Collect the address with the offer paperwork so nobody has to ask twice. Aim for it to arrive a day before they start, so day one opens with something in their hands, not just a calendar invite.</p>

<h2>A simple checklist</h2>
<ul>
<li>Name, spelled correctly, and the joining date</li>
<li>Office or home delivery address</li>
<li>Team line or message for the mug</li>
<li>Manager's handwritten note</li>
<li>Order placed 10 days before joining</li>
<li>Preview checked and approved</li>
</ul>
<p>Get these six right and the rest of the kit is detail. The person opening the box won't remember the brand of the pen. They'll remember that their name was already on a mug when they walked in.</p>
{{cta:corporate}}
`
},
{
  slug: "what-to-write-on-a-new-joinee-mug",
  coverImg: "/images/cover-what-to-write-on-a-new-joinee-mug.jpg",
  title: "What to Write on a New Joinee Mug: 40 Lines for Welcome Kits",
  desc: "Forty lines to print on a welcome mug for new employees: warm, funny, team-specific and short enough to read at a glance. Plus how to place the name and logo so it looks good.",
  date: "2026-12-30",
  excerpt: "The name goes on top. The hard part is the line underneath. Here are forty that work, sorted by the kind of team you are.",
  body: `
<p>A welcome mug has room for three things: your logo, their name and one short line. The logo and name are easy. The line is where most mugs go generic, with something like "Welcome aboard!" in a font nobody chose.</p>
<p>A good line is short (under six words reads at a glance), sounds like your team and still makes sense in a year. Here are forty, grouped so you can pick by the kind of team you are.</p>

<h2>Warm and simple</h2>
<ul>
<li>Welcome to the team</li>
<li>Glad you're here</li>
<li>We saved you a seat</li>
<li>Officially one of us</li>
<li>Day one of many</li>
<li>Good things start here</li>
<li>Happy you said yes</li>
<li>The team just got better</li>
</ul>

<h2>For tea and coffee people</h2>
<ul>
<li>Coffee first, onboarding second</li>
<li>Chai, then changing the world</li>
<li>Refill as needed</li>
<li>Your first of many refills</li>
<li>Powered by filter coffee</li>
<li>Meetings go better with tea</li>
<li>Strong coffee for strong ideas</li>
<li>Cutting chai at 4, always</li>
</ul>

<h2>For engineering and product teams</h2>
<ul>
<li>Fuel for your first sprint</li>
<li>Ready, set, ship</li>
<li>Commit early, commit often</li>
<li>It works on my mug</li>
<li>Hello, world</li>
<li>Your first deploy is on us</li>
<li>Debugging since day one</li>
<li>New repo, who dis</li>
</ul>

<h2>For sales, marketing and customer teams</h2>
<ul>
<li>Here to make things happen</li>
<li>First call, best call</li>
<li>Big targets, bigger mugs</li>
<li>Great ideas need great coffee</li>
<li>Customers will love you</li>
<li>Brewing big plans</li>
</ul>

<h2>For startups</h2>
<ul>
<li>Employee number one of many</li>
<li>Early, and that matters</li>
<li>Building it together</li>
<li>Day one energy, every day</li>
<li>Small team, big plans</li>
<li>You're part of the story now</li>
</ul>

<h2>For interns and campus joiners</h2>
<ul>
<li>First job, first mug</li>
<li>Learning starts here</li>
<li>From campus to company</li>
<li>Ask everything, always</li>
</ul>

{{maker:welcome}}

<h2>How to lay it out</h2>
<p>Keep the order simple: logo at the top, name in the middle and biggest, the line underneath in a lighter style. Print the main side so it faces the person drinking when they hold the mug in their right hand, because that's the side they see every morning.</p>
<ul>
<li><strong>Use the name they use.</strong> If Venkataraman goes by Venky, ask which one they'd like. Then check the spelling twice.</li>
<li><strong>Keep the logo small.</strong> A mug that is mostly logo feels like promotional stock. A mug that is mostly their name feels like a gift.</li>
<li><strong>Skip the date.</strong> "Joined Jan 2027" ages fast. A line that's about them stays fresh.</li>
<li><strong>Same line for a batch, own line when you can.</strong> For a big intake, one team line keeps it simple. For small teams, letting the manager pick a line per person makes it land.</li>
</ul>

<h2>Before you print</h2>
<p>Always look at a preview. Names that look fine typed can wrap badly, and a logo that's sharp on screen can be blurry when printed. A preview catches both before you spend anything. You can try any of these lines with your logo and a name on our <a href="/new-employee-welcome-mugs/">welcome mug page</a>, and for a whole list of joiners, paste their names on the <a href="/team/">team page</a> and see every mug at once.</p>
{{cta:corporate}}
`
}

];
