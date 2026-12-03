export interface Story {
  id: string;
  art: string;
  title: { en: string; hi: string };
  pages: { art: string; en: string; hi: string }[];
  moral: { en: string; hi: string };
}

const s = (id: string, art: string, te: string, th: string, pages: [string, string, string][], me: string, mh: string): Story => ({
  id, art, title: { en: te, hi: th }, pages: pages.map(([a, en, hi]) => ({ art: a, en, hi })), moral: { en: me, hi: mh },
});

// All stories are original text written for this project.
export const STORIES: Story[] = [
  s('s1','🐘','Ellie Shares Her Mangoes','एली ने आम बाँटे',[
    ['🐘','Ellie the elephant found a tree full of mangoes.','हाथी एली को आमों से भरा पेड़ मिला।'],
    ['🦁','Leo the lion was hungry and looked sad.','शेर लियो को भूख लगी थी और वह उदास था।'],
    ['🥭','Ellie gave Leo two big mangoes.','एली ने लियो को दो बड़े आम दिए।'],
    ['😊','They ate together and smiled.','दोनों ने साथ खाया और मुस्कुराए।']],
    'Sharing makes everyone happy.','बाँटने से सब खुश होते हैं।'),
  s('s2','🐼','Pip the Panda Says Thank You','पांडा पिप ने धन्यवाद कहा',[
    ['🐼','Pip the panda got a red balloon from a friend.','पांडा पिप को दोस्त से लाल गुब्बारा मिला।'],
    ['🎈','Pip was so happy that he jumped up and down.','पिप खुशी से उछलने लगा।'],
    ['🙏','Then he remembered to say thank you.','फिर उसे धन्यवाद कहना याद आया।'],
    ['💛','His friend smiled a big smile.','उसका दोस्त बहुत मुस्कुराया।']],
    'Saying thank you is kind.','धन्यवाद कहना अच्छी बात है।'),
  s('s3','🦁','Leo Cleans Up','लियो ने सफ़ाई की',[
    ['🧸','Leo played with all his toys on the floor.','लियो ने सारे खिलौनों से खेला।'],
    ['🌙','Soon it was time for bed.','जल्दी ही सोने का समय हो गया।'],
    ['🧺','Leo put every toy back in the basket.','लियो ने हर खिलौना टोकरी में रखा।'],
    ['😴','Now the room was tidy and he slept well.','कमरा साफ़ था और वह आराम से सोया।']],
    'Tidy up after you play.','खेलने के बाद सामान जगह पर रखो।'),
  s('s4','🐢','The Slow and Steady Turtle','धीरे चलने वाला कछुआ',[
    ['🐢','Tilly the turtle wanted to reach the pond.','कछुई टिल्ली को तालाब तक जाना था।'],
    ['🐇','A rabbit hopped past and laughed.','एक खरगोश कूदता हुआ हँसकर निकल गया।'],
    ['🚶','Tilly kept walking, step by step.','टिल्ली एक-एक कदम चलती रही।'],
    ['💧','She reached the cool pond and splashed happily.','वह ठंडे तालाब पहुँची और खुशी से छप-छप की।']],
    'Keep trying, little by little.','धीरे-धीरे कोशिश करते रहो।'),
  s('s5','🐦','Chiku Learns to Fly','चीकू ने उड़ना सीखा',[
    ['🪺','Chiku the little bird sat in her nest.','नन्ही चिड़िया चीकू अपने घोंसले में बैठी थी।'],
    ['🌬️','She was scared to fly.','उसे उड़ने से डर लग रहा था।'],
    ['🪽','Mama bird said, "Try one flap."','माँ ने कहा, "बस एक बार पंख फड़फड़ाओ।"'],
    ['☁️','Chiku flapped and flew up to the clouds.','चीकू ने पंख फड़फड़ाए और बादलों तक उड़ गई।']],
    'Be brave and try new things.','हिम्मत करके कुछ नया आज़माओ।'),
  s('s6','🐝','The Busy Bee','व्यस्त मधुमक्खी',[
    ['🐝','Bella the bee flew from flower to flower.','मधुमक्खी बेला फूल-फूल पर उड़ी।'],
    ['🌼','She collected sweet nectar all morning.','उसने सुबह भर मीठा रस इकट्ठा किया।'],
    ['🍯','The nectar became yummy honey.','वह रस मीठा शहद बन गया।'],
    ['🏠','Everyone in the hive had honey to eat.','छत्ते में सबको खाने को शहद मिला।']],
    'Hard work brings sweet rewards.','मेहनत का फल मीठा होता है।'),
  s('s7','🐟','The Little Fish Is Kind','नन्ही मछली की दया',[
    ['🐟','A little fish saw a crab stuck under a rock.','एक नन्ही मछली ने देखा कि केकड़ा पत्थर के नीचे फँसा है।'],
    ['🪨','She called her friends to help.','उसने दोस्तों को मदद के लिए बुलाया।'],
    ['🤝','Together they pushed the rock away.','सबने मिलकर पत्थर हटा दिया।'],
    ['🦀','The crab said thank you and waved.','केकड़े ने धन्यवाद कहकर हाथ हिलाया।']],
    'Help friends who need you.','ज़रूरत में दोस्तों की मदद करो।'),
  s('s8','🐰','Bunny Washes Hands','खरगोश ने हाथ धोए',[
    ['🐰','Bunny came home after playing in the mud.','खरगोश मिट्टी में खेलकर घर आया।'],
    ['🧼','Mama said, "Wash your hands with soap."','माँ ने कहा, "साबुन से हाथ धोओ।"'],
    ['🫧','Bunny made lots of bubbles and scrubbed.','खरगोश ने खूब झाग बनाकर हाथ मले।'],
    ['✨','Clean hands, happy bunny!','साफ़ हाथ, खुश खरगोश!']],
    'Clean hands keep us healthy.','साफ़ हाथ हमें स्वस्थ रखते हैं।'),
  s('s9','🌳','The Tree and the Seed','पेड़ और बीज',[
    ['🌱','Mia planted a tiny seed in the soil.','मिया ने मिट्टी में एक छोटा बीज बोया।'],
    ['💧','Every day she gave it a little water.','रोज़ उसने उसे थोड़ा पानी दिया।'],
    ['🌿','One morning a green sprout peeked out.','एक सुबह हरा अंकुर बाहर झाँका।'],
    ['🌳','Years later it was a big tree with shade for all.','सालों बाद वह बड़ा पेड़ बना जिसकी छाँव सबको मिली।']],
    'Take care of nature.','प्रकृति का ध्यान रखो।'),
  s('s10','🌙','Goodnight, Little Animals','शुभ रात्रि, नन्हे जानवर',[
    ['🌅','The sun went down slowly.','सूरज धीरे-धीरे डूब गया।'],
    ['🐘','Elephant yawned and closed his eyes.','हाथी ने जम्हाई ली और आँखें बंद कर लीं।'],
    ['🦁','Lion curled up next to Panda.','शेर पांडा के पास सिमटकर लेट गया।'],
    ['⭐','The stars twinkled. Goodnight, everyone.','तारे टिमटिमाए। सबको शुभ रात्रि।']],
    'Sleep well to grow strong.','अच्छी नींद से हम बड़े और मज़बूत बनते हैं।'),
];
