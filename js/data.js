/* All learning content lives here: worlds, words, monsters, stories, letters.
   Word row: [id, English, Hebrew, "meet" sentence, "ask" sentence, "boss" sentence] */
const D = {};

D.colors = { red:'#e8323c', blue:'#2d7ff0', green:'#4cc13c', yellow:'#ffd21f', orange:'#ff8a1e', purple:'#8e44d6', pink:'#ff7fc0', black:'#2f2d38' };

D.worlds = [
 { id:'slime', he:'מַעְבֶּדֶת הַסְּלַיְים', en:'Colors', topic:'צְבָעִים', bg:'#17614a', bg2:'#0f4435', game:'slime', meet:'jar', boss:'gloop',
   words:[
   ['red','red','אָדֹם','Red! Red slime!','I want red slime!','Oh no! My nose is red!'],
   ['blue','blue','כָּחֹל','Blue! Blue slime!','I want blue slime!','The blue monster is dancing!'],
   ['green','green','יָרֹק','Green! Green slime!','I want green slime!','Yuck! My milk is green!'],
   ['yellow','yellow','צָהֹב','Yellow! Yellow slime!','I want yellow slime!','I have big yellow teeth!'],
   ['orange','orange','כָּתֹם','Orange! Orange slime!','I want orange slime!','My hair is orange!'],
   ['purple','purple','סָגֹל','Purple! Purple slime!','I want purple slime!','I see a purple dinosaur!'],
   ['pink','pink','וָרֹד','Pink! Pink slime!','I want pink slime!','The big bad monster likes pink!'],
   ['black','black','שָׁחֹר','Black! Black slime!','I want black slime!','It is a black, black night!']]},
 { id:'food', he:'הַמִּטְבָּח הַמַּגְעִיל', en:'Food', topic:'אֹכֶל', bg:'#b93a26', bg2:'#7f2417', game:'feed', meet:'pot', boss:'chompa',
   words:[
   ['pizza','pizza','פִּיצָה','Pizza! Yummy pizza!','I want a pizza!','There is a sock on my pizza!'],
   ['apple','apple','תַּפּוּחַ','Apple! A red apple!','I want an apple!','There is a worm in my apple!'],
   ['banana','banana','בָּנָנָה','Banana! A yellow banana!','I want a banana!','I put a banana on my head!'],
   ['egg','egg','בֵּיצָה','An egg! It is an egg!','I want an egg!','Crack! The egg is on my foot!'],
   ['cake','cake','עוּגָה','Cake! A big cake!','I want a cake!','I am sitting on the cake!'],
   ['milk','milk','חָלָב','Milk! A glass of milk!','I want some milk!','The spider is swimming in the milk!'],
   ['cheese','cheese','גְּבִינָה','Cheese! Stinky cheese!','I want some cheese!','This cheese smells like feet!'],
   ['icecream','ice cream','גְּלִידָה','Ice cream! Cold ice cream!','I want ice cream!','My ice cream is on the cat!']]},
 { id:'dark', he:'הַמַּרְתֵּף הֶחָשׁוּךְ', en:'Animals', topic:'חַיּוֹת', bg:'#1c2f45', bg2:'#0d1826', game:'torch', meet:'door', boss:'shadow',
   words:[
   ['spider','spider','עַכָּבִישׁ','Spider! It is a spider!','Where is the spider?','Help! A spider is in my hair!'],
   ['bat','bat','עֲטַלֵּף','Bat! It is a bat!','Where is the bat?','The bat sleeps upside down!'],
   ['cat','cat','חָתוּל','Cat! It is a cat!','Where is the cat?','The cat says: meow!'],
   ['dog','dog','כֶּלֶב','Dog! It is a dog!','Where is the dog?','The dog ate my shoe!'],
   ['snake','snake','נָחָשׁ','Snake! It is a snake!','Where is the snake?','The snake says: sss!'],
   ['frog','frog','צְפַרְדֵּעַ','Frog! It is a frog!','Where is the frog?','Kiss the frog! Mwah!'],
   ['shark','shark','כָּרִישׁ','Shark! It is a shark!','Where is the shark?','There is a shark in my bath!'],
   ['dinosaur','dinosaur','דִּינוֹזָאוּר','Dinosaur! It is a dinosaur!','Where is the dinosaur?','The dinosaur has tiny hands!']]},
 { id:'ghosts', he:'מְרוֹץ הָרוּחוֹת', en:'Numbers', topic:'מִסְפָּרִים', bg:'#2b52a3', bg2:'#1b3570', game:'ghosts', meet:'door', boss:'boohoo',
   words:[
   ['one','one','אַחַת','One! One ghost!','Catch one ghost!','I have one big eye!'],
   ['two','two','שְׁתַּיִם','Two! Two ghosts!','Catch two ghosts!','Two bats are in the bed!'],
   ['three','three','שָׁלוֹשׁ','Three! Three ghosts!','Catch three ghosts!','Three frogs are on my head!'],
   ['four','four','אַרְבַּע','Four! Four ghosts!','Catch four ghosts!','I ate four stinky socks!'],
   ['five','five','חָמֵשׁ','Five! Five ghosts!','Catch five ghosts!','Give me five!'],
   ['six','six','שֵׁשׁ','Six! Six ghosts!','Catch six ghosts!','Six sleepy spiders!'],
   ['seven','seven','שֶׁבַע','Seven! Seven ghosts!','Catch seven ghosts!','I have seven teeth!'],
   ['eight','eight','שְׁמוֹנֶה','Eight! Eight ghosts!','Catch eight ghosts!','The spider has eight legs!'],
   ['nine','nine','תֵּשַׁע','Nine! Nine ghosts!','Catch nine ghosts!','Nine silly snakes!'],
   ['ten','ten','עֶשֶׂר','Ten! Ten ghosts!','Catch ten ghosts!','I ate ten pizzas! Burp!']]},
 { id:'factory', he:'מִפְעַל הַמִּפְלָצוֹת', en:'Body', topic:'חֶלְקֵי הַגּוּף', bg:'#b8640f', bg2:'#7d4108', game:'maker', meet:'jar', boss:'frank',
   words:[
   ['eye','eye','עַיִן','Eye! It is an eye!','Give me an eye!','My eye is as big as a pizza!'],
   ['nose','nose','אַף','Nose! It is a nose!','Give me a nose!','My nose is green! Achoo!'],
   ['mouth','mouth','פֶּה','Mouth! It is a mouth!','Give me a big mouth!','Open your mouth and say: aaah!'],
   ['ear','ear','אֹזֶן','Ear! It is an ear!','Give me an ear!','There is a banana in my ear!'],
   ['hand','hand','יָד','Hand! It is a hand!','Give me a hand!','A hand is under the bed!'],
   ['leg','leg','רֶגֶל','Leg! It is a leg!','Give me a leg!','I can jump on one leg!'],
   ['hair','hair','שֵׂעָר','Hair! Crazy hair!','Give me some hair!','My hair is dancing!'],
   ['tooth','tooth','שֵׁן','Tooth! It is a tooth!','Give me a tooth!','I have only one tooth!']]},
 { id:'feelings', he:'קַרְנַבַל הַפַּרְצוּפִים', en:'Feelings', topic:'רְגָשׁוֹת', bg:'#a5326f', bg2:'#6f1d49', game:'pies', meet:'door', boss:'moody',
   words:[
   ['happy','happy','שָׂמֵחַ','Happy! I am happy!','Get the happy monster!','Hooray! I am so happy!'],
   ['sad','sad','עָצוּב','Sad! I am sad!','Get the sad monster!','Boo hoo! I am so sad!'],
   ['angry','angry','כּוֹעֵס','Angry! I am angry!','Get the angry monster!','Grrr! I am very angry!'],
   ['scared','scared','מְפֻחָד','Scared! I am scared!','Get the scared monster!','Eek! A mouse! I am scared!'],
   ['sleepy','sleepy','עָיֵף','Sleepy! I am sleepy!','Get the sleepy monster!','Yawn! I am so sleepy!'],
   ['hungry','hungry','רָעֵב','Hungry! I am hungry!','Get the hungry monster!','I am hungry! I can eat a house!'],
   ['silly','silly','מְטֹרְלָל','Silly! I am silly!','Get the silly monster!','Blah blah blah! I am silly!'],
   ['sick','sick','חוֹלֶה','Sick! I am sick!','Get the sick monster!','Achoo! I am sick!']]},
 { id:'haunted', he:'הַחֶדֶר הָרָדוּף', en:'Haunted room', topic:'הַבַּיִת, בְּתוֹךְ, עַל, מִתַּחַת', bg:'#54407a', bg2:'#35264f', game:'hide', meet:'door', boss:'creak',
   words:[
   ['bed','bed','מִטָּה','Bed! It is a bed!','Where is the bed?','A monster is jumping on my bed!'],
   ['door','door','דֶּלֶת','Door! It is a door!','Where is the door?','Knock, knock! Open the door!'],
   ['chair','chair','כִּסֵּא','Chair! It is a chair!','Where is the chair?','The chair is walking!'],
   ['box','box','קֻפְסָה','Box! It is a box!','Where is the box?','Do not open the box!'],
   ['window','window','חַלּוֹן','Window! It is a window!','Where is the window?','Who is at the window?'],
   ['in','in','בְּתוֹךְ','In! The ghost is in the box!','Show me: in the box!','The ghost is in the box!'],
   ['on','on','עַל','On! The ghost is on the box!','Show me: on the box!','The ghost is on the box!'],
   ['under','under','מִתַּחַת','Under! The ghost is under the box!','Show me: under the box!','Ouch! The ghost is under the box!']]},
 { id:'disco', he:'דִּיסְקוֹ מִפְלָצוֹת', en:'Actions', topic:'פְּעֻלּוֹת', bg:'#0d6f7c', bg2:'#074a54', game:'says', meet:'door', boss:'boogie',
   words:[
   ['jump','jump','לִקְפֹּץ','Jump! I can jump!','Monster says: jump!','I can jump over the house!'],
   ['dance','dance','לִרְקֹד','Dance! I can dance!','Monster says: dance!','Dance with the zombie!'],
   ['sleep','sleep','לִישֹׁן','Sleep! I can sleep!','Monster says: sleep!','Shh! Monsters sleep in the day!'],
   ['run','run','לָרוּץ','Run! I can run!','Monster says: run!','Run! The dinosaur is coming!'],
   ['eat','eat','לֶאֱכֹל','Eat! I can eat!','Monster says: eat!','I eat worms for breakfast!'],
   ['clap','clap','לִמְחֹא כַּפַּיִם','Clap! I can clap!','Monster says: clap!','Clap your hands for the monster!'],
   ['sing','sing','לָשִׁיר','Sing! I can sing!','Monster says: sing!','I sing in the toilet!'],
   ['fly','fly','לָעוּף','Fly! I can fly!','Monster says: fly!','Look at me! I can fly!']]},
 { id:'arcade', he:'מְכוֹנַת הַצַּעֲצוּעִים', en:'Toys', topic:'צַעֲצוּעִים וְגִבּוֹרִים', bg:'#c22a57', bg2:'#84163a', game:'claw', meet:'gift', boss:'clawdia',
   words:[
   ['robot','robot','רוֹבּוֹט','Robot! It is a robot!','Get the robot!','The robot says: beep, beep!'],
   ['ball','ball','כַּדּוּר','Ball! It is a ball!','Get the ball!','Kick the ball! Goal!'],
   ['car','car','מְכוֹנִית','Car! A fast car!','Get the car!','The monster drives a car!'],
   ['rocket','rocket','רָקֶטָה','Rocket! It is a rocket!','Get the rocket!','Three, two, one! Go, rocket!'],
   ['ninja','ninja','נִינְגָ׳ה','Ninja! It is a ninja!','Get the ninja!','Shh! The ninja is hiding!'],
   ['unicorn','unicorn','חַד קֶרֶן','Unicorn! It is a unicorn!','Get the unicorn!','The unicorn made a rainbow poo!'],
   ['dragon','dragon','דְּרָקוֹן','Dragon! It is a dragon!','Get the dragon!','The dragon has hot breath!'],
   ['crown','crown','כֶּתֶר','Crown! A gold crown!','Get the crown!','I am the king! Where is my crown?']]},
 { id:'party', he:'מְסִבַּת הַמִּפְלָצוֹת', en:'Talking', topic:'מְדַבְּרִים אַנְגְּלִית', bg:'#2a7d3f', bg2:'#175028', game:'talk', meet:'door', boss:'king',
   words:[
   ['hello','hello','שָׁלוֹם','Hello! Hello, monster!','Say hello!','Hello! I am your new friend!'],
   ['goodbye','goodbye','לְהִתְרָאוֹת','Goodbye! Goodbye, monster!','Say goodbye!','Goodbye! I am going home!'],
   ['please','please','בְּבַקָּשָׁה','Please! Ice cream, please!','Say please!','Please, please, please!'],
   ['thankyou','thank you','תּוֹדָה','Thank you! Thank you, monster!','Say thank you!','A present! Thank you!'],
   ['yes','yes','כֵּן','Yes! Yes, yes, yes!','Say yes!','Do you like pizza? Yes!'],
   ['no','no','לֹא','No! No, no, no!','Say no!','Do you eat socks? No!'],
   ['help','help','הַצִּילוּ','Help! Help me!','Say help!','Help! I am stuck in the slime!'],
   ['goodnight','good night','לַיְלָה טוֹב','Good night! Good night, monster!','Say good night!','Good night! Sleep tight!']]},
];
D.word = {};
D.worlds.forEach((w,wi)=>{ w.n=wi; w.words=w.words.map(([id,en,he,meet,ask,boss])=>D.word[id]={id,en,he,meet,ask,boss,w:wi}); });

/* which free-licensed picture belongs to which word (others are drawn in art.js) */
D.emoji = { pizza:'pizza', apple:'red-apple', banana:'banana', egg:'egg', cake:'birthday-cake', milk:'glass-of-milk', cheese:'cheese-wedge', icecream:'soft-ice-cream',
 spider:'spider', bat:'bat', cat:'cat', dog:'dog', snake:'snake', frog:'frog', shark:'shark', dinosaur:'t-rex',
 bed:'bed', door:'door', chair:'chair', box:'package', window:'window',
 robot:'robot', ball:'soccer-ball', car:'racing-car', rocket:'rocket', ninja:'ninja', unicorn:'unicorn', dragon:'dragon-face', crown:'crown' };
D.extraIcons = ['socks','worm','bone','wrapped-gift','key','toilet','full-moon','trophy','hamburger','cookie','jack-o-lantern','candle','crystal-ball','star','doughnut','books'];

D.steps = [
 {id:'meet', he:'נָעִים לְהַכִּיר'}, {id:'find', he:'אֵיפֹה זֶה?'}, {id:'sig', he:'הַמִּשְׂחָק הַמְּיֻחָד'},
 {id:'memory', he:'זִכָּרוֹן'}, {id:'pop', he:'בּוּעוֹת'}, {id:'boss', he:'הַבּוֹס!'} ];
D.sigHe = { slime:'מְעַרְבְּבִים סְלַיְים', feed:'הַאֲכִילוּ אוֹתִי', torch:'פָּנָס בַּחֹשֶׁךְ', ghosts:'לוֹכְדֵי הָרוּחוֹת', maker:'בּוֹנִים מִפְלֶצֶת', pies:'עוּגָה בַּפַּרְצוּף', hide:'מַחְבּוֹאִים', says:'הַמִּפְלֶצֶת אָמְרָה', claw:'מְכוֹנַת הַצְּבָת', talk:'מָה אוֹמְרִים?' };

/* Hebrew instructions, shown and spoken */
D.help = {
 meet:'דִּפְקוּ וְגַלּוּ מִי שָׁם!', find:'הַקְשִׁיבוּ וְלִחְצוּ עַל הַתְּמוּנָה הַנְּכוֹנָה.', memory:'מִצְאוּ זוּגוֹת: תְּמוּנָה וְקוֹל.', pop:'פּוֹצְצוּ רַק אֶת מָה שֶׁשּׁוֹמְעִים!',
 boss:'עֲנוּ נָכוֹן וְזִרְקוּ סְלַיְים עַל הַבּוֹס!', slime:'בְּאֵיזֶה צֶבַע לִשְׁפֹּךְ?', feed:'הַמִּפְלֶצֶת רְעֵבָה! מָה הִיא רוֹצָה?', torch:'הָזִיזוּ אֶת הַפָּנָס וְחַפְּשׂוּ בַּחֹשֶׁךְ.',
 ghosts:'תִּפְסוּ רוּחוֹת, וְאָז לִחְצוּ עַל הַפַּעֲמוֹן.', maker:'בְּנוּ מִפְלֶצֶת! אֵיזֶה חֵלֶק חָסֵר?', pies:'זִרְקוּ עוּגָה עַל הַמִּפְלֶצֶת הַנְּכוֹנָה!', hide:'אֵיפֹה הָרוּחַ מִתְחַבֵּאת?',
 says:'עֲשׂוּ מָה שֶׁהַמִּפְלֶצֶת אוֹמֶרֶת!', claw:'אֵיזֶה צַעֲצוּעַ לִתְפֹּס?', talk:'מָה אוֹמְרִים עַכְשָׁו?', detective:'הַקְשִׁיבוּ לָרְמָזִים וּמִצְאוּ אֶת הַמִּפְלֶצֶת.',
 trace:'צִיְּרוּ עִם הָאֶצְבַּע מֵהַנְּקֻדָּה הַיְּרֻקָּה.', hunt:'אֵיזוֹ אוֹת שְׁמַעְתֶּם?', spell:'בְּנוּ אֶת הַמִּלָּה. בְּאַנְגְּלִית מַתְחִילִים מִשְּׂמֹאל!', daily:'הַהַפְתָּעָה שֶׁל הַיּוֹם!',
 build:'בְּנוּ אֶת הַמִּפְלֶצֶת שֶׁלָּכֶם!', egg:'לִחְצוּ עַל הַבֵּיצָה!', home:'לְאָן הוֹלְכִים?', say:'עַכְשָׁו אַתֶּם! אִמְרוּ בְּקוֹל רָם.',
 mic:'לִחְצוּ עַל הַמִּיקְרוֹפוֹן וְאִמְרוּ אֶת הַמִּלָּה!', micok:'שָׁמַעְתִּי אֶתְכֶם! כָּל הַכָּבוֹד!', micno:'כִּמְעַט! הַקְשִׁיבוּ וְנַסּוּ שׁוּב.', micquiet:'לֹא שָׁמַעְתִּי. דַּבְּרוּ חָזָק יוֹתֵר!', micnice:'נִסָּיוֹן יָפֶה! מַמְשִׁיכִים.' };

/* Monsters. look = options of monster() in art.js */
D.monsters = [
 // bosses, one per world
 {id:'gloop', boss:1, name:'Gloop', v:'am_fenrir', p:.95, en:'I am Gloop! I am made of slime!', he:'עָשׂוּי מִסְּלַיְים. נִדְבָּק לַכִּסֵּא כָּל בֹּקֶר.', look:{s:'blob',c:'#4cc13c',e:3,t:'one',pat:'drip',hair:'ant'}},
 {id:'chompa', boss:1, name:'Chompa', v:'am_santa', p:.95, en:'I am Chompa! I eat everything!', he:'אָכַל פַּעַם מְקָרֵר שָׁלֵם. גַּם אֶת הַדֶּלֶת.', look:{s:'wide',c:'#e8512f',e:2,t:'many',horns:'two',pat:'belly'}},
 {id:'shadow', boss:1, name:'Shadow', v:'am_onyx', p:1, en:'I am Shadow! I live in the dark!', he:'גָּר בַּחֹשֶׁךְ, אֲבָל יָשֵׁן עִם מְנוֹרַת לַיְלָה.', look:{s:'fuzz',c:'#5b6b8c',e:4,t:'fangs',ears:'point'}},
 {id:'boohoo', boss:1, name:'Boo Hoo', v:'bm_fable', p:1.1, en:'I am Boo Hoo! Boo! Did I scare you?', he:'רוּחַ שֶׁמַּפְחִידָה רַק אֶת עַצְמָהּ.', look:{s:'ghost',c:'#eef4ff',e:2,t:'none'}},
 {id:'frank', boss:1, name:'Franky', v:'am_fenrir', p:.9, en:'I am Franky! Is this my leg?', he:'תָּמִיד מְאַבֵּד יָד. פַּעַם מָצָא אוֹתָהּ בַּמַּקְפִּיא.', look:{s:'cube',c:'#8fbf4a',e:2,t:'one',hair:'flat',ears:'bolt',pat:'stitch'}},
 {id:'moody', boss:1, name:'Moody', v:'af_bella', p:1.05, en:'I am Moody! I am happy! No, I am sad!', he:'צוֹחֶקֶת, בּוֹכָה וְצוֹחֶקֶת שׁוּב. וְזֶה רַק בַּבֹּקֶר.', look:{s:'pear',c:'#ff7fc0',e:1,t:'fangs',hair:'curl',pat:'spots'}},
 {id:'creak', boss:1, name:'Creaky', v:'bm_george', p:.95, en:'I am Creaky! I live under your bed!', he:'גָּר מִתַּחַת לַמִּטָּה. מִתְלוֹנֵן עַל הָאָבָק.', look:{s:'tall',c:'#8e6bd1',e:3,t:'many',horns:'two',pat:'stripes'}},
 {id:'boogie', boss:1, name:'Boogie', v:'am_puck', p:1.05, en:'I am Boogie! Dance with me!', he:'רוֹקֵד גַּם בַּמִּקְלַחַת. בְּעִקָּר בַּמִּקְלַחַת.', look:{s:'hump',c:'#19b5c4',e:2,t:'one',hair:'mohawk',acc:['phones']}},
 {id:'clawdia', boss:1, name:'Clawdia', v:'bf_emma', p:1.05, en:'I am Clawdia! All the toys are mine!', he:'אוֹסֶפֶת צַעֲצוּעִים. מַחְזִירָה? אַף פַּעַם.', look:{s:'tri',c:'#ff5a7a',e:5,t:'fangs',hair:'ant',pat:'spots'}},
 {id:'king', boss:1, name:'King Stinky', v:'am_santa', p:.9, en:'I am King Stinky! Smell my royal feet!', he:'הַמֶּלֶךְ שֶׁל כָּל הַמִּפְלָצוֹת. לֹא הֶחְלִיף גַּרְבַּיִם מֵאָז שֶׁנּוֹלַד.', look:{s:'pear',c:'#6fae2e',e:1,t:'many',ears:'round',pat:'belly',acc:['crown','cape']}},
 // hatched from eggs, two per world
 {id:'blink', name:'Blinky', v:'af_nicole', p:1.2, en:'I am Blinky! I see you!', he:'לֹא מִצְמֵץ מִיּוֹם שְׁלִישִׁי.', look:{s:'blob',c:'#ffb02e',e:1,t:'one',ears:'point'}},
 {id:'drip', name:'Drippy', v:'am_puck', p:1.2, en:'I am Drippy! Do you have a tissue?', he:'הַנֶּזֶלֶת שֶׁלּוֹ זָכְתָה בְּתַחֲרוּת.', look:{s:'tall',c:'#46c7a8',e:2,t:'none',nose:1,hair:'tuft',pat:'drip'}},
 {id:'burpo', name:'Burpo', v:'am_fenrir', p:1.1, en:'I am Burpo! Excuse me! Burp!', he:'מְגַהֵק אֶת הָאָלֶף בֵּית.', look:{s:'wide',c:'#ff8a1e',e:2,t:'one',hair:'tuft',pat:'belly'}},
 {id:'noodle', name:'Noodle', v:'af_sky', p:1.15, en:'I am Noodle! I love spaghetti!', he:'הַשֵּׂעָר שֶׁלָּהּ הוּא בְּעֶצֶם סְפָּגֶטִי.', look:{s:'pear',c:'#e8c03a',e:2,t:'fangs',hair:'long'}},
 {id:'fluff', name:'Fluffy', v:'am_onyx', p:1, en:'I am Fluffy! I am very, very scary!', he:'חוֹשֵׁב שֶׁהוּא מַפְחִיד. כֻּלָּם רוֹצִים לְחַבֵּק אוֹתוֹ.', look:{s:'fuzz',c:'#ff9ccf',e:2,t:'fangs',horns:'two'}},
 {id:'webby', name:'Webby', v:'bf_isabella', p:1.15, en:'I am Webby! I have eight best friends!', he:'סָרְגָה סְוֶדֶר מִקּוּרֵי עַכָּבִישׁ. הוּא מְגָרֵד.', look:{s:'blob',c:'#6a5acd',e:5,t:'fangs',hair:'tuft',pat:'spots'}},
 {id:'floaty', name:'Floaty', v:'af_nicole', p:1.1, en:'I am Floaty! I go through walls! Ouch!', he:'עוֹבֶרֶת דֶּרֶךְ קִירוֹת. חוּץ מֵהַיּוֹם.', look:{s:'ghost',c:'#c9b8ff',e:3,t:'one',hair:'bow'}},
 {id:'mathew', name:'Professor Ten', v:'bm_lewis', p:1.05, en:'I am Professor Ten! One, two, five! Oops!', he:'פְּרוֹפֶסוֹר לְמִסְפָּרִים. סוֹפֵר עַד שָׁלוֹשׁ.', look:{s:'cube',c:'#3f8cff',e:2,t:'one',hair:'tuft',acc:['glasses']}},
 {id:'handy', name:'Handy', v:'am_puck', p:1.05, en:'I am Handy! High five! And five! And five!', he:'נוֹתֵן כִּיף גַּם לָעֵצִים.', look:{s:'hump',c:'#d96b2b',e:3,t:'many',ears:'round',pat:'stripes'}},
 {id:'wiggy', name:'Wiggy', v:'af_bella', p:1.15, en:'I am Wiggy! Do not touch my hair!', he:'בַּשֵּׂעָר שֶׁלָּהּ גָּרָה מִשְׁפָּחָה שֶׁל עֲטַלֵּפִים.', look:{s:'tri',c:'#2fb0a0',e:2,t:'fangs',hair:'curl'}},
 {id:'grumps', name:'Grumps', v:'am_onyx', p:.95, en:'I am Grumps! I hate Mondays! And Tuesdays!', he:'כּוֹעֵס עַל הַשֶּׁמֶשׁ, עַל הַיָּרֵחַ וְעַל הַמָּרָק.', look:{s:'cube',c:'#c0392b',e:2,t:'many',horns:'two',f:'angry'}},
 {id:'giggle', name:'Giggles', v:'af_sky', p:1.25, en:'I am Giggles! Hee hee hee hee!', he:'מַתְחִילָה לִצְחֹק וְלֹא זוֹכֶרֶת לָמָּה.', look:{s:'blob',c:'#ffd21f',e:4,t:'one',ears:'bunny',f:'silly'}},
 {id:'dusty', name:'Dusty', v:'bm_fable', p:1.05, en:'I am Dusty! Achoo! Sorry! Achoo!', he:'מִתְעַטֵּשׁ וּמַעֲלִים אֶת הָרָהִיטִים.', look:{s:'fuzz',c:'#a99a86',e:3,t:'none',nose:1}},
 {id:'knock', name:'Knock Knock', v:'bm_daniel', p:1, en:'Knock, knock! I am Knock Knock!', he:'דּוֹפֵק בַּדֶּלֶת גַּם כְּשֶׁהִיא פְּתוּחָה.', look:{s:'tall',c:'#b5651d',e:1,t:'many',ears:'bolt',pat:'stripes'}},
 {id:'zumba', name:'Zumba Zombie', v:'am_michael', p:1, en:'I am a zombie! I want brains! And music!', he:'זוֹמְבִּי שֶׁבָּא רַק בִּשְׁבִיל הַמּוּזִיקָה.', look:{s:'pear',c:'#9ccf6b',e:2,t:'one',hair:'flat',pat:'stitch',f:'silly'}},
 {id:'flap', name:'Flappy', v:'af_heart', p:1.25, en:'I am Flappy! Look, I can fly! Bonk!', he:'יוֹדַעַת לָעוּף. עוֹד לֹא יוֹדַעַת לַעֲצֹר.', look:{s:'hump',c:'#7b4fd0',e:2,t:'fangs',ears:'point',acc:['wings']}},
 {id:'beep', name:'Beepy', v:'am_echo', p:1.1, en:'I am Beepy! Beep! I need a battery!', he:'חֲצִי מִפְלֶצֶת, חֲצִי טוֹסְטֶר.', look:{s:'cube',c:'#9fb4c7',e:1,t:'many',hair:'ant',ears:'bolt'}},
 {id:'sparkle', name:'Sparkle', v:'bf_emma', p:1.2, en:'I am Sparkle! I made a rainbow! Oops!', he:'כְּשֶׁהִיא מַפְלִיצָה יוֹצֵאת קֶשֶׁת בֶּעָנָן.', look:{s:'pear',c:'#ffa6e0',e:2,t:'none',horns:'uni',hair:'long',pat:'spots'}},
 {id:'snotty', name:'Sir Snot', v:'bm_george', p:1.05, en:'I am Sir Snot! How do you do?', he:'אַבִּיר מְנֻמָּס מְאֹד. לֹחַץ יָד? עָדִיף שֶׁלֹּא.', look:{s:'tall',c:'#a8d13a',e:2,t:'one',nose:1,acc:['tophat','bowtie']}},
 {id:'moon', name:'Moony', v:'af_nicole', p:1.05, en:'I am Moony! Shh! It is bedtime!', he:'אַגָּדִית! שׁוֹמֶרֶת עַל כָּל הַחֲלוֹמוֹת הַמַּצְחִיקִים.', look:{s:'ghost',c:'#ffe58a',e:2,t:'one',horns:'uni',f:'sleepy',acc:['wings']}},
];
D.mon = Object.fromEntries(D.monsters.map(m=>[m.id,m]));
D.eggs = D.monsters.filter(m=>!m.boss).map(m=>m.id);

/* wardrobe: id, English, Hebrew, price in bones */
D.acc = [
 ['partyhat','a party hat','כּוֹבַע מְסִבָּה',10],['glasses','glasses','מִשְׁקָפַיִם',15],['bowtie','a bow tie','עֲנִיבַת פַּרְפַּר',15],['ninja','a ninja mask','מַסֵּכַת נִינְגָ׳ה',25],
 ['tophat','a top hat','מִגְבַּעַת',25],['phones','headphones','אָזְנִיּוֹת',30],['patch','a pirate patch','רְטִיָּה שֶׁל פִּירָט',30],['propeller','a propeller hat','כּוֹבַע מַדְחֵף',35],
 ['cape','a superhero cape','גְּלִימַת גִּבּוֹר עַל',40],['wings','bat wings','כַּנְפֵי עֲטַלֵּף',50],['crown','a crown','כֶּתֶר',60],['rainbow','rainbow slime','סְלַיְים קֶשֶׁת',80] ];

/* free lines: id -> [voice, text] */
const N='af_heart';
D.lines = {
 p0:[N,'Great job!'],p1:[N,'Wow!'],p2:[N,'Yes! That is right!'],p3:[N,'Amazing!'],p4:[N,'You are a star!'],p5:[N,'Super!'],p6:[N,'Fantastic!'],p7:[N,'Well done!'],p8:[N,'Yay!'],p9:[N,'Perfect!'],
 n0:[N,'Oops! Try again!'],n1:[N,'Hmm, not this one.'],n2:[N,'Uh oh! One more time!'],n3:['am_puck','Ha ha ha! Nope!'],
 boo:['am_fenrir','Boo!'],yuck:['am_puck','Yuck! No, thank you!'],yum:['am_puck','Yum yum yum! Thank you!'],imhungry:['am_puck','I am so hungry!'],ew:[N,'Yuck! That is stinky!'],tickle:['am_puck','Hee hee! That tickles!'],
 turn:[N,'Your turn!'],sayit:[N,'Say it with me!'],go:[N,'Ready? Go!'],bedtime:[N,'Good night! See you tomorrow!'],egg:[N,'Look! An egg!'],newm:[N,'Hooray! A new monster!'],and:['am_puck','and'],
 dig:['am_puck','What is under there?'],where:[N,'Where is it?'],missing:[N,'What is missing?'],
 mixorange:[N,'Red and yellow make orange!'],mixgreen:[N,'Blue and yellow make green!'],mixpurple:[N,'Red and blue make purple!'],
 bossin:['am_fenrir','Ha ha ha! You can not beat me!'],bosshit0:['am_fenrir','Ouch!'],bosshit1:['am_fenrir','Hey! Stop it!'],bosshit2:['am_fenrir','Oh no! Slime!'],bosshit3:['am_fenrir','My beautiful face!'],bossout:['am_fenrir','Okay, okay! You win! Can I have a hug?'],bossha:['am_fenrir','Ha ha! You missed!'],
 done:[N,'All done! Hooray!'],alive:['am_fenrir','I am alive! Thank you!'],count:[N,'Let us count!'],toomany:[N,'Oh no! Too many ghosts!'],toofew:[N,'More ghosts, please!'],
 h_ubed:[N,'The ghost is under the bed!'],h_obed:[N,'The ghost is on the bed!'],h_ibox:[N,'The ghost is in the box!'],h_obox:[N,'The ghost is on the box!'],h_uchair:[N,'The ghost is under the chair!'],h_ochair:[N,'The ghost is on the chair!'],h_door:[N,'The ghost is at the door!'],h_window:[N,'The ghost is at the window!'],
 name:[N,'What is your name?'],welcome:['am_puck','Hello! Welcome to Monster House!'],find:[N,'Find the monster!'],e1:[N,'It has one eye!'],e2:[N,'It has two eyes!'],e3:[N,'It has three eyes!'],e4:[N,'It has four eyes!'],
 is_red:[N,'It is red!'],is_blue:[N,'It is blue!'],is_green:[N,'It is green!'],is_yellow:[N,'It is yellow!'],is_orange:[N,'It is orange!'],is_purple:[N,'It is purple!'],is_pink:[N,'It is pink!'],
 is_happy:[N,'It is happy!'],is_sad:[N,'It is sad!'],is_angry:[N,'It is angry!'],is_scared:[N,'It is scared!'],is_sleepy:[N,'It is sleepy!'],is_silly:[N,'It is silly!'],
 oneeye:[N,'One eye!'],twoeyes:[N,'Two eyes!'],threeeyes:[N,'Three eyes!'],foureyes:[N,'Four eyes!'],
};
D.acc.forEach(a=>D.lines['a_'+a[0]]=[N,a[1][0].toUpperCase()+a[1].slice(1)+'!']);

/* what to say: picture scene -> correct phrase. id, Hebrew situation */
D.talk = [
 ['hello','מִפְלֶצֶת חֲדָשָׁה דּוֹפֶקֶת בַּדֶּלֶת.'],['goodbye','הַמִּפְלֶצֶת הוֹלֶכֶת הַבַּיְתָה.'],['please','הַמִּפְלֶצֶת רוֹצָה גְּלִידָה.'],['thankyou','קִבַּלְתֶּם מַתָּנָה!'],
 ['yes','רוֹצִים שֶׁהַמִּפְלֶצֶת תִּרְקֹד?'],['no','רוֹצִים לֶאֱכֹל גֶּרֶב מַסְרִיחַ?'],['help','הַמִּפְלֶצֶת נִתְקְעָה בַּסְּלַיְים!'],['goodnight','הַמִּפְלֶצֶת הוֹלֶכֶת לִישֹׁן.'] ];

/* Stories. Page: [scene, English, Hebrew, sound]. Scene items: [what, x%, y%, size%, extra class] */
D.stories = [
 { id:'bed', he:'מִי מִתַּחַת לַמִּטָּה?', en:'Who is under my bed?', c:'#35264f', cover:'creak', pages:[
  [{bg:'room',it:[['i:bed',50,62,46],['i:cat',58,51,17]]},'It is night. The cat is on the bed.','לַיְלָה. הֶחָתוּל עַל הַמִּטָּה.','chime'],
  [{bg:'room',it:[['i:bed',50,62,46],['i:cat',58,51,17,'shake']]},'Knock, knock, knock! What is that?','טוּק טוּק טוּק! מָה זֶה?','knock'],
  [{bg:'room',it:[['i:dog',50,55,34,'hop']]},'Is it a dog? No!','זֶה כֶּלֶב? לֹא!','boing'],
  [{bg:'room',it:[['i:t-rex',50,50,46,'hop']]},'Is it a dinosaur? No!','זֶה דִּינוֹזָאוּר? לֹא!','stomp'],
  [{bg:'dark',it:[['i:bed',50,52,56],['eyes',50,80,20]]},'It is under the bed! I am scared!','זֶה מִתַּחַת לַמִּטָּה! אֲנִי מְפֻחָד!','creak'],
  [{bg:'room',it:[['m:creak',50,52,56,'pop']]},'Boo! It is a big, purple monster!','בּוּ! זֹאת מִפְלֶצֶת גְּדוֹלָה וּסְגֻלָּה!','boo'],
  [{bg:'dark',it:[['m:creak:scared',50,52,50,'shake']]},'"I am scared," says the monster. "It is dark!"','אֲנִי מְפֻחָד, אוֹמֶרֶת הַמִּפְלֶצֶת. חָשׁוּךְ פֹּה!','whimper'],
  [{bg:'room',it:[['m:creak:sleep',44,46,40],['i:bed',50,66,54],['i:cat',66,55,16]]},'Good night, cat. Good night, monster. Oops!','לַיְלָה טוֹב, חָתוּל. לַיְלָה טוֹב, מִפְלֶצֶת. אוּפְּס!','fart']],
  q:['What is under the bed?','מָה הָיָה מִתַּחַת לַמִּטָּה?',['m:creak','i:dog','i:t-rex'],0] },
 { id:'hungry', he:'הַמִּפְלֶצֶת שֶׁאָכְלָה הַכֹּל', en:'The very hungry Chompa', c:'#7f2417', cover:'chompa', pages:[
  [{bg:'kitchen',it:[['m:chompa:hungry',50,58,42]]},'This is Chompa. Chompa is hungry!','זֶה צ׳וֹמְפָּה. צ׳וֹמְפָּה רָעֵב!','grumble'],
  [{bg:'kitchen',it:[['m:chompa',68,58,44],['i:red-apple',24,60,18,'tomouth']]},'Chompa eats one apple.','צ׳וֹמְפָּה אוֹכֵל תַּפּוּחַ אֶחָד.','munch'],
  [{bg:'kitchen',it:[['m:chompa',68,56,50],['i:pizza',22,42,18,'tomouth'],['i:pizza',24,72,18,'tomouth']]},'Chompa eats two pizzas.','צ׳וֹמְפָּה אוֹכֵל שְׁתֵּי פִּיצוֹת.','munch'],
  [{bg:'kitchen',it:[['m:chompa',66,55,58],['i:birthday-cake',18,34,17,'tomouth'],['i:birthday-cake',22,58,17,'tomouth'],['i:birthday-cake',16,80,17,'tomouth']]},'Chompa eats three big cakes.','צ׳וֹמְפָּה אוֹכֵל שָׁלוֹשׁ עוּגוֹת גְּדוֹלוֹת.','munch'],
  [{bg:'kitchen',it:[['m:chompa:silly',64,54,66],['i:chair',14,40,20,'tomouth'],['i:door',18,74,20,'tomouth']]},'Chompa eats the chair and the door!','צ׳וֹמְפָּה אוֹכֵל אֶת הַכִּסֵּא וְאֶת הַדֶּלֶת!','munch'],
  [{bg:'kitchen',it:[['m:chompa:sick',50,54,74,'shake']]},'Oh no! Chompa is sick!','אוֹי לֹא! צ׳וֹמְפָּה חוֹלֶה!','grumble'],
  [{bg:'kitchen',it:[['m:chompa:wow',50,56,60],['i:pizza',14,24,14,'spin'],['i:chair',84,24,16,'spin'],['i:door',14,72,16,'spin'],['i:red-apple',86,70,12,'spin'],['i:birthday-cake',50,12,14,'spin']]},'BURP!','גְּרֶפְּס!','burp'],
  [{bg:'kitchen',it:[['m:chompa:hungry',46,58,42],['i:soft-ice-cream',80,60,20,'hop']]},'I am happy now! Can I have ice cream, please?','עַכְשָׁו אֲנִי שָׂמֵחַ! אֶפְשָׁר גְּלִידָה, בְּבַקָּשָׁה?','boing']],
  q:['How many pizzas?','כַּמָּה פִּיצוֹת אָכַל צ׳וֹמְפָּה?',['w:one','w:two','w:three'],1] },
 { id:'smell', he:'מָה זֶה הָרֵיחַ הַזֶּה?', en:'What is that smell?', c:'#175028', cover:'king', pages:[
  [{bg:'yard',it:[['i:ninja',28,60,28],['i:unicorn',72,60,30]]},'The ninja and the unicorn play ball.','הַנִּינְגָ׳ה וְחַד הַקֶּרֶן מְשַׂחֲקִים בְּכַדּוּר.','boing'],
  [{bg:'yard',it:[['i:ninja',28,60,28,'shake'],['i:unicorn',72,60,30,'shake'],['stink',50,40,30]]},'Eww! What is that smell?','אִיכְס! מָה זֶה הָרֵיחַ הַזֶּה?','fart'],
  [{bg:'yard',it:[['i:cheese-wedge',50,56,34,'hop']]},'Is it the cheese? No!','זֹאת הַגְּבִינָה? לֹא!','boing'],
  [{bg:'yard',it:[['i:dog',50,56,36,'hop']]},'Is it the dog? No!','זֶה הַכֶּלֶב? לֹא!','bark'],
  [{bg:'yard',it:[['i:unicorn',50,56,40,'shake']]},'Is it you, unicorn? No! Not today!','זֶה אַתָּה, חַד קֶרֶן? לֹא! לֹא הַיּוֹם!','giggle'],
  [{bg:'yard',it:[['sock',50,54,44,'pop'],['stink',30,36,24],['stink',72,34,24]]},'It is a sock! A very old, green sock!','זֶה גֶּרֶב! גֶּרֶב יָרֹק וְיָשָׁן מְאֹד!','splat'],
  [{bg:'yard',it:[['m:king:happy',50,54,56,'pop']]},'"My sock!" says King Stinky. "Thank you!"','הַגֶּרֶב שֶׁלִּי! אוֹמֵר הַמֶּלֶךְ סְטִינְקִי. תּוֹדָה!','win'],
  [{bg:'yard',it:[['m:king:silly',50,56,40],['i:ninja',18,62,24,'awl'],['i:unicorn',82,62,26,'awr']]},'Now smell my feet! Run, ninja! Run, unicorn!','עַכְשָׁו תָּרִיחוּ אֶת הָרַגְלַיִם שֶׁלִּי! רוּצוּ!','fart']],
  q:['What was the smell?','מֵאֵיפֹה בָּא הָרֵיחַ?',['i:dog','i:cheese-wedge','sock'],2] },
];
D.stories.forEach(s=>{ s.pages.forEach((p,i)=>D.lines['st_'+s.id+i]=[N,p[1]]); D.lines['st_'+s.id+'q']=[N,s.q[0]]; });

/* Letters: picture word + strokes (SVG paths in a 100x120 box; baseline 100, x-height 50, cap 15) */
D.abc = {
 A:['apple','M50 15L18 100|M50 15L82 100|M30 70H70','M74 50V100|M74 66C68 44 26 46 26 76C26 104 66 106 74 84'],
 B:['bat','M28 15V100|M28 15C74 12 74 55 28 55C82 54 82 101 28 100','M28 15V100|M28 66C36 44 76 46 76 75C76 105 36 106 28 86'],
 C:['cat','M80 32C62 6 20 14 20 58C20 102 62 110 80 84','M74 62C62 42 26 46 26 75C26 104 62 108 74 88'],
 D:['dog','M26 15V100|M26 15C98 12 98 102 26 100','M74 66C66 44 24 46 24 75C24 105 66 106 74 86|M74 15V100'],
 E:['egg','M28 15V100|M28 15H76|M28 56H68|M28 100H76','M26 74H75C74 40 26 42 26 76C26 106 62 106 74 90'],
 F:['frog','M28 15V100|M28 15H76|M28 56H66','M70 22C54 10 44 20 44 36V100|M26 50H64'],
 G:['green','M80 32C62 6 20 14 20 58C20 104 80 110 80 62H54','M74 66C66 44 24 46 24 74C24 102 66 102 74 84|M74 50V98C74 122 38 122 28 108'],
 H:['happy','M24 15V100|M76 15V100|M24 56H76','M28 15V100|M28 68C38 44 72 44 72 68V100'],
 I:['icecream','M50 15V100','M50 50V100|M50 26V31'],
 J:['jump','M64 15V78C64 106 28 106 26 78','M58 50V102C58 122 34 122 28 110|M58 26V31'],
 K:['king','M28 15V100|M76 15L28 62L78 100','M30 15V100|M70 50L30 78L72 100'],
 L:['leg','M30 15V100H76','M50 15V100'],
 M:['milk','M18 100V15|M18 15L50 70L82 15V100','M18 50V100|M18 66C24 44 50 44 50 66V100|M50 66C56 44 82 44 82 66V100'],
 N:['nose','M24 100V15|M24 15L76 100V15','M28 50V100|M28 68C38 44 72 44 72 68V100'],
 O:['orange','M50 14C6 14 6 102 50 102C94 102 94 14 50 14','M50 48C16 48 16 102 50 102C84 102 84 48 50 48'],
 P:['pizza','M28 15V100|M28 15C82 12 82 64 28 62','M28 50V120|M28 66C36 44 76 46 76 75C76 105 36 106 28 86'],
 Q:['queen','M50 14C6 14 6 102 50 102C94 102 94 14 50 14|M58 78L84 106','M74 66C66 44 24 46 24 75C24 105 66 106 74 86|M74 50V120'],
 R:['robot','M28 15V100|M28 15C80 12 80 60 28 58L78 100','M32 50V100|M32 70C38 50 56 44 70 54'],
 S:['spider','M76 30C62 6 24 12 26 36C28 62 78 50 78 78C78 108 30 108 22 84','M70 58C58 42 30 46 32 60C34 76 72 70 72 87C72 106 36 106 28 91'],
 T:['ten','M18 15H82|M50 15V100','M48 24V86C48 102 62 104 72 96|M28 50H68'],
 U:['unicorn','M24 15V68C24 112 76 112 76 68V15','M28 50V80C28 106 64 106 72 82|M72 50V100'],
 V:['van','M18 15L50 100L82 15','M24 50L50 100L76 50'],
 W:['window','M12 15L32 100L50 36L68 100L88 15','M14 50L32 100L50 60L68 100L86 50'],
 X:['box','M22 15L78 100|M78 15L22 100','M26 50L74 100|M74 50L26 100'],
 Y:['yellow','M20 15L50 58|M80 15L50 58V100','M26 50L50 96|M76 50L42 118'],
 Z:['zombie','M22 15H78L22 100H78','M28 50H72L28 100H72'],
};
Object.entries(D.abc).forEach(([L,a])=>{
  const w=D.word[a[0]]?D.word[a[0]].en:a[0];
  D.lines['L_'+L]=[N,L==='A'?'This is the letter A.':L+'.'];
  D.lines['LW_'+L]=[N, L==='X'?'X! Box ends with X!' : `${L} is for ${w}!`];
});
D.spell = ['cat','bat','dog','red','bed','box','egg','leg','ten','six','run','yes','one','two','milk','frog','ball','blue','hand','sing','fly','car','sad','eye'];

if (typeof module!=='undefined') module.exports=D;
