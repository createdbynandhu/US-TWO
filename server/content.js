// English question decks. Players may answer in any language.
const item=(q,...o)=>({q:[q],o:o.map(x=>[x])});
export const decks={
 truth:[
 item('What was your first impression of me?','Send your partner a sweet voice note.'),
 item('Which little thing I do makes you smile?','Give your partner three genuine compliments.'),
 item('What memory would you replay?','Make a funny face for your partner.'),
 item('What is something you have always wanted to tell me?','Invent a cute nickname for your partner.'),
 item('What is your favorite thing about our relationship?','Describe your partner in three words.')],
 know:[
 item('My ideal weekend?','Stay home','Go exploring','Meet friends'),
 item('My favorite surprise?','Love letter','Food','A trip'),
 item('When I feel stressed, what helps most?','A hug','Quiet time','Talking'),
 item('My dream holiday?','Beach','Mountains','City'),
 item('My favorite kind of message?','Good morning','Random funny meme','Long love note')],
 secret:[
 item('Choose your perfect date night.','Movie and cuddles','Midnight drive'),
 item('A dream trip together?','Hill station','Beach villa'),
 item('Pick a little treat.','Ice cream','Hot chocolate'),
 item('Our next hobby together?','Cooking','Dancing'),
 item('A perfect Sunday morning?','Sleep in','Breakfast outside')],
 flirty:[
 item('Send a message that would make your partner blush.'),
 item('Describe your favorite way to be shown affection.'),
 item('Give your partner a charming imaginary date invitation.'),
 item('Hold hands for a moment, or send a virtual heart.'),
 item('Tell your partner what makes them attractive to you.')],
 deep:[
 item('What would make our next year feel meaningful?'),
 item('When do you feel most understood by me?'),
 item('What small tradition should we start?'),
 item('What is a dream you want us to support together?'),
 item('How can I make you feel more appreciated?')],
 wheel:[
 item('Memory: share one moment you never want to forget.'),
 item('Compliment: say something you admire about your partner.'),
 item('Laugh: tell your worst joke.'),
 item('Dream: plan an imaginary holiday in 30 seconds.'),
 item('Gratitude: thank your partner for something small.')],
 battle:[
 item('Which planet is known as the Red Planet?','Mars','Venus','Jupiter'),
 item('How many sides does a hexagon have?','6','5','8'),
 item('Which animal is the largest mammal?','Blue whale','Elephant','Giraffe'),
 item('What is 12 × 8?','96','88','108'),
 item('Which ocean is the largest?','Pacific','Atlantic','Indian')],
 date:[
 item('Each suggest a date under ₹500. Pick one together.'),
 item('Create a three-song playlist for each other.'),
 item('Choose a recipe you would love to cook together.'),
 item('Take or share a photo of something that reminds you of each other.'),
 item('Plan a ten-minute phone-free conversation, or a video call.')]
};
export const modes=['truth','know','secret','flirty','deep','wheel','battle','date','surprise'];
export const local=(a,l)=>a?.[l]??a?.[0]??'';

// These are used for open-ended conversation and challenge cards; quiz and choice
// games keep their original mechanics. Mood never changes correctness.
export const moodCards={
 cute:['Share a tiny thing that made you smile today.','Invent a sweet nickname for your partner.','Describe your ideal cozy evening together.','What little surprise would brighten your partner’s day?','Send a three-word message that makes your partner smile.'],
 romantic:['Describe one moment that made you feel close to your partner.','Write a tiny love letter in one sentence.','Describe your dream anniversary date.','Share a song that reminds you of your partner and why.','What everyday gesture makes you feel loved?'],
 funny:['Invent a silly nickname or tell a short joke.','Describe your relationship as a comedy movie title.','What is the funniest misunderstanding you remember?','Invent a ridiculous date idea for a rainy day.','Describe your partner as a cartoon character, kindly.'],
 flirty:['Send a charming compliment that would make your partner smile.','Describe your favorite look or outfit on your partner.','Write a playful invitation for your next date.','What little gesture from your partner makes you blush?','Describe a romantic moment you would like to recreate.'],
 deep:['What is something you hope to experience together someday?','What helps you feel safe and understood?','What small goal could you support each other with?','What do you appreciate about the way your partner listens?','Describe a tradition you want to build together.']
};
