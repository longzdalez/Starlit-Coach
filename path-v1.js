/* Starlit Living: 🌟 The Starlit Path
   A ladder of 7 realms and 28 practices for mind, body and soul.
   Each step teaches one practice. Practise it on enough different days to master it,
   and the next step unlocks. Stars ✦ are earned for learning, practising, mastering,
   streaks and daily sparks; they raise your rank. Everything stays on the phone.
   Loaded last (after colours-v1.js). */
{
/* ================= Content ================= */
const AREA = { Mind: '🧠', Body: '🌿', Soul: '✨' };
const B = (label, secs, mode) => [label, secs, mode];   // one breathing phase

const REALMS = [
 { id: 'roots', icon: '🌱', name: 'Roots', sub: 'Arriving in yourself', steps: [
  { id: 'slow-breaths', icon: '🌬️', title: 'Slow, Easy Breaths', area: 'Mind', mins: 2, days: 3, kind: 'breath',
    breath: { mins: 2, phases: [B('Breathe in', 4, 'in'), B('Breathe out slowly', 6, 'out')] },
    why: 'Breathing out for longer than you breathe in tells your nervous system it is safe. Your heart rate eases and your body shifts towards "rest and digest". It is the simplest calming tool you will ever carry.',
    how: ['Sit or lie comfortably and let your shoulders drop.', 'Breathe in gently through your nose for 4.', 'Breathe out slowly, through your nose or softly parted lips, for 6.', 'Follow the glowing orb. If your mind wanders, simply come back to the next breath.'] },
  { id: 'morning-light', icon: '🌅', title: 'Morning Light', area: 'Body', mins: 10, days: 3, kind: 'do',
    why: 'Daylight soon after waking is the strongest signal your body clock receives. It helps you feel alert in the day and sleepy at night, and is linked with better mood. Even a cloudy sky is many times brighter than indoor light.',
    how: ['Within an hour of waking, step outside for about 10 minutes.', 'No sunglasses if you can, and never look straight at the sun.', 'Combine it with a short walk, a cup of tea on the doorstep or the school run.', 'Tap "I did it today" when you have.'] },
  { id: 'body-scan', icon: '🫧', title: 'The Body Scan', area: 'Mind', mins: 5, days: 3, kind: 'timer',
    timer: { mins: 5, cues: [[0, 'Lie or sit comfortably. Close your eyes. Feel the weight of your body being held.'], [30, 'Bring your attention to your feet. Notice warmth, coolness, tingling, or nothing at all.'], [75, 'Move slowly up through your lower legs and knees. Let them soften.'], [120, 'Your thighs, hips and belly. Let your belly rise and fall with the breath.'], [165, 'Your chest, back and shoulders. Let your shoulders drop a little more.'], [210, 'Your arms, hands and fingers. Notice any sensation.'], [245, 'Your neck, jaw, face and scalp. Unclench your jaw. Soften your brow.'], [275, 'Now feel your whole body at once, breathing. Rest here.']] },
    why: 'The body scan is a core practice of Mindfulness-Based Stress Reduction (MBSR), developed by Jon Kabat-Zinn and studied for decades. It trains attention and helps you notice tension before it builds up.',
    how: ['Find somewhere you won’t be disturbed for 5 minutes.', 'Press Begin and follow the gentle prompts as they appear.', 'There is no right thing to feel. Simply notice.'] },
  { id: 'three-good', icon: '🌟', title: 'Three Good Things', area: 'Soul', mins: 5, days: 3, kind: 'reflect',
    prompt: 'Write down three things that went well today, and why each one happened or mattered.',
    why: 'In a well-known 2005 study by Martin Seligman and colleagues, people who wrote down three good things each evening for one week felt happier, and less down, for up to six months afterwards.',
    how: ['Best done in the evening.', 'They can be tiny: a kind word, a warm drink, a moment of sunshine.', 'For each one, add why it happened.', 'Your words are saved privately in your Journal.'] },
 ] },

 { id: 'breath', icon: '🌬️', name: 'Breath of Life', sub: 'The ancient art of breathing', steps: [
  { id: 'cyclic-sigh', icon: '😮‍💨', title: 'The Cyclic Sigh', area: 'Mind', mins: 3, days: 3, kind: 'breath',
    breath: { mins: 3, phases: [B('Breathe in', 2, 'in'), B('Sip in a little more', 1, 'in2'), B('Long sigh out', 6, 'out')] },
    why: 'A double breath in, then a long, slow breath out: the body’s own reset button. In a 2023 Stanford study, five minutes a day of cyclic sighing for a month lifted mood and eased anxiety, slightly more than the same time spent in mindfulness meditation.',
    how: ['Breathe in through your nose.', 'At the top, take one extra short sip of air to fill your lungs completely.', 'Then let it all go in a long, slow sigh through your mouth.', 'Keep it gentle and unhurried.'] },
  { id: 'coherent', icon: '💓', title: 'Coherent Breathing', area: 'Body', mins: 5, days: 3, kind: 'breath',
    breath: { mins: 5, phases: [B('Breathe in', 5.5, 'in'), B('Breathe out', 5.5, 'out')] },
    why: 'Breathing at about five and a half breaths a minute brings your heart and breath into a smooth rhythm. Research links this pace with higher heart rate variability, a sign of a calm, resilient nervous system.',
    how: ['Sit upright but relaxed.', 'Breathe in and out through your nose, smoothly, with no pauses.', 'Let the breath be soft and low, into your belly.', 'Follow the orb for 5 minutes.'] },
  { id: 'box', icon: '⬜', title: 'Box Breathing', area: 'Mind', mins: 3, days: 3, kind: 'breath',
    breath: { mins: 3, phases: [B('Breathe in', 4, 'in'), B('Hold', 4, 'hold'), B('Breathe out', 4, 'out'), B('Hold', 4, 'hold')] },
    why: 'Four equal sides: in, hold, out, hold. Box breathing is taught to soldiers, police and first responders to stay calm and clear-headed under pressure. It is perfect before an exam, interview or difficult conversation.',
    how: ['Breathe in for 4.', 'Hold gently for 4, without straining.', 'Breathe out for 4.', 'Hold empty for 4, then begin again.', 'If holding feels uncomfortable, make the holds shorter.'] },
  { id: 'humming', icon: '🐝', title: 'Humming Bee Breath', area: 'Soul', mins: 3, days: 3, kind: 'breath',
    breath: { mins: 3, phases: [B('Breathe in', 4, 'in'), B('Hum out… mmmm', 8, 'hum')] },
    why: 'Bhramari, the "bee breath", comes from the yoga tradition. The soft vibration is deeply soothing, and a 2002 study found that humming raised nitric oxide in the nose around fifteen-fold. Nitric oxide helps the airways and blood vessels.',
    how: ['Sit comfortably and close your eyes.', 'Breathe in through your nose.', 'With your mouth closed, breathe out while making a low, steady "mmmm" hum, like a bee.', 'Feel the buzz in your face and chest. You can gently cover your ears to feel it more.'] },
 ] },

 { id: 'temple', icon: '🧘', name: 'The Moving Temple', sub: 'Waking up the body', steps: [
  { id: 'stretch', icon: '🤸', title: 'Gentle Morning Stretch', area: 'Body', mins: 5, days: 3, kind: 'routine',
    routine: [['Neck rolls', 30, 'Slowly roll your head in half circles, ear to chest to ear. No full circles.'], ['Shoulder rolls', 30, 'Roll your shoulders up, back and down. Then forwards.'], ['Side stretch: left', 30, 'Reach your right arm up and over to the left. Breathe into your side.'], ['Side stretch: right', 30, 'Reach your left arm up and over to the right.'], ['Forward fold', 40, 'Stand, knees soft, and let your upper body hang towards the floor. Nod your head gently.'], ['Cat and cow', 60, 'On hands and knees: arch your back up like a cat, then let it dip as you look up. Move with your breath.'], ['Child’s pose', 60, 'Knees wide, sit back towards your heels, arms long in front, forehead down. Breathe.'], ['Stand tall', 20, 'Stand, feet hip-width apart. Breathe in and reach up. Breathe out and let your arms float down.']],
    why: 'A few minutes of gentle movement each morning eases stiffness, loosens the spine and wakes up circulation. It is a lovely way to say good morning to your body.',
    how: ['You’ll need a little floor space and something soft for your knees.', 'Move slowly and never into pain.', 'Press Begin and follow each move as it appears.'],
    note: 'If you have back, neck or joint problems, check with your GP or physio first, and skip anything that hurts.' },
  { id: 'circuit', icon: '💪', title: 'Seven-Minute Strength', area: 'Body', mins: 7, days: 3, kind: 'routine',
    routine: [['Marching on the spot', 40, 'Lift your knees and swing your arms. Warm up.'], ['Rest', 10, 'Breathe.'], ['Wall push-ups', 30, 'Hands on a wall at shoulder height. Lower your chest towards it, then push back.'], ['Rest', 10, 'Shake out your arms.'], ['Chair squats', 30, 'Stand in front of a chair. Sit back until you just touch it, then stand up again.'], ['Rest', 10, 'Breathe.'], ['Glute bridges', 30, 'Lie on your back, knees bent. Lift your hips, squeeze, and lower slowly.'], ['Rest', 10, 'Breathe.'], ['Calf raises', 30, 'Hold a wall or chair. Rise up onto your toes, then lower slowly.'], ['Rest', 10, 'Breathe.'], ['Knee plank', 20, 'Forearms on the floor, knees down, body in a straight line. Hold and breathe.'], ['Rest', 10, 'Breathe.'], ['Step-ups or marching', 40, 'Step up and down on the bottom stair, holding the rail, or march on the spot.'], ['Rest', 10, 'Nearly there.'], ['Arm circles', 30, 'Arms out to the sides, small circles forwards, then backwards.'], ['Slow breaths', 60, 'Stand or sit. Breathe slowly and feel your heartbeat settle. Well done.']],
    why: 'UK guidelines recommend strength exercises on at least two days a week. They keep muscles and bones strong, support balance and are linked with better mood and sleep. You can do it all at home with a wall and a chair.',
    how: ['Go at your own pace. Fewer, slower repetitions are better than rushing.', 'Stop if you feel pain, dizziness or chest discomfort.', 'Press Begin and follow along.'],
    note: 'If you have a health condition or haven’t exercised for a long time, check with your GP first.' },
  { id: 'qigong', icon: '☯️', title: 'Qigong: Holding Up the Sky', area: 'Soul', mins: 5, days: 3, kind: 'timer',
    timer: { mins: 5, cues: [[0, 'Stand with feet hip-width apart, knees soft, arms by your sides. Breathe naturally.'], [20, 'Interlace your fingers in front of your belly, palms up.'], [35, 'Breathing in, slowly raise your hands up the front of your body. Turn your palms to face the sky as they pass your face.'], [55, 'Press gently up towards the sky. Feel the stretch through your whole body.'], [70, 'Breathing out, open your arms wide and let them float down to your sides like falling feathers.'], [90, 'Repeat slowly: hands up with the in-breath, float down with the out-breath.'], [180, 'Keep the movement soft and flowing, like water. No strain.'], [270, 'For the last few, let the movement get slower and slower.'], [290, 'Rest your hands on your belly. Stand still and notice how you feel.']] },
    why: 'This is the first movement of the Ba Duan Jin, or "Eight Pieces of Brocade", a Chinese qigong set practised for around a thousand years. Studies of Ba Duan Jin and tai chi suggest benefits for balance, flexibility, sleep and mood.',
    how: ['Stand in a quiet space with room to raise your arms.', 'Move slowly, linking each movement to your breath.', 'Follow the prompts as they appear.'] },
  { id: 'walk-med', icon: '👣', title: 'Walking Meditation', area: 'Mind', mins: 10, days: 3, kind: 'timer',
    timer: { mins: 10, cues: [[0, 'Stand still for a moment. Feel your feet on the ground.'], [20, 'Begin walking slowly. Much slower than usual.'], [40, 'Feel each part of each step: lifting… moving… placing.'], [120, 'When your mind wanders, gently bring it back to the feeling of your feet.'], [240, 'Notice the ground, the air on your skin, the sounds around you.'], [360, 'You might silently say "arriving, arriving" with each step.'], [480, 'Let your pace slow even more for the last minutes.'], [570, 'Come to a stop. Stand still and feel your whole body.']] },
    why: 'Walking meditation is taught in many traditions, and was beautifully championed by the Zen teacher Thich Nhat Hanh, who said to walk "as if you are kissing the Earth with your feet". It brings mindfulness into movement, great if sitting still is hard.',
    how: ['Indoors (walk up and down a room) or outdoors on a quiet path.', 'Keep your phone in your pocket. The timer will chime when it’s time to stop.', 'There is nowhere to get to.'] },
 ] },

 { id: 'heart', icon: '💗', name: 'The Open Heart', sub: 'Kindness, inside and out', steps: [
  { id: 'metta', icon: '🕊️', title: 'Loving-Kindness', area: 'Soul', mins: 6, days: 3, kind: 'timer',
    timer: { mins: 6, cues: [[0, 'Sit comfortably. Place a hand on your heart if you like. Breathe gently.'], [20, 'Bring to mind someone who loves you, or loved you. Feel their warmth.'], [45, 'Now offer those wishes to yourself: May I be safe. May I be well. May I be happy. May I be at peace.'], [120, 'Bring to mind someone you care about. Silently wish them: May you be safe. May you be well. May you be happy. May you be at peace.'], [195, 'Now someone neutral, perhaps a neighbour or shopkeeper. Offer them the same wishes.'], [265, 'If you feel ready, someone you find difficult. Wish them well, as best you can.'], [320, 'Finally, all beings everywhere: May all beings be safe, well, happy and at peace.']] },
    why: 'Loving-kindness (metta) comes from Buddhist tradition. In a 2008 study by Barbara Fredrickson, people who practised it for seven weeks felt more positive emotions, more connected and more satisfied with life.',
    how: ['Say the phrases silently, slowly, with feeling.', 'If warmth doesn’t come, that’s fine. The intention is what matters.', 'Follow the prompts as they appear.'] },
  { id: 'sc-pause', icon: '🤲', title: 'The Self-Compassion Pause', area: 'Mind', mins: 2, days: 3, kind: 'do',
    why: 'Created by researcher Kristin Neff. Being kind to yourself when things go wrong is linked with less anxiety and depression, more resilience and more motivation to try again.',
    how: ['Next time you feel stressed, upset or self-critical, pause.', 'Place a hand on your heart.', 'Say to yourself: "This is a hard moment."', '"Hard moments are part of life. I’m not alone."', '"May I be kind to myself right now."', 'Tap "I did it today" afterwards.'] },
  { id: 'kindness', icon: '🎁', title: 'A Daily Kindness', area: 'Soul', mins: 5, days: 3, kind: 'do',
    why: 'In studies by Sonja Lyubomirsky and others, doing small acts of kindness made people noticeably happier. Kindness lifts the giver as much as the receiver.',
    how: ['Do one kind thing today, big or small.', 'Ideas: a genuine compliment, a thank-you message, helping a neighbour, letting someone go first, a surprise treat.', 'Bonus: try one nobody will ever know was you.', 'Tap "I did it today" afterwards.'] },
  { id: 'grat-letter', icon: '💌', title: 'The Gratitude Letter', area: 'Soul', mins: 15, days: 1, kind: 'reflect',
    prompt: 'Write to someone who changed your life for the better but whom you never properly thanked. Tell them what they did and how it affected you.',
    why: 'In Seligman’s 2005 study, writing and delivering a gratitude letter gave the biggest boost in happiness of all the exercises tested, lasting about a month.',
    how: ['Take your time. Be specific.', 'If you can, read it to them in person or on a call. If not, send it, or simply keep it.', 'Your letter is saved privately in your Journal.'] },
 ] },

 { id: 'rest', icon: '🌙', name: 'Deep Rest', sub: 'Restoring body and mind', steps: [
  { id: 'digital-sunset', icon: '📵', title: 'The Digital Sunset', area: 'Body', mins: 60, days: 3, kind: 'do',
    why: 'Bright screens and stimulating content late at night keep your brain alert and can delay sleep. A screen-free hour before bed gives your mind a chance to wind down.',
    how: ['Choose a time about an hour before bed.', 'Put your phone on charge outside the bedroom or across the room, and switch off the TV and laptop.', 'Read, stretch, take a bath, listen to calm music, or talk.', 'Tap "I did it today" (in the morning is fine).'] },
  { id: '478', icon: '🌌', title: 'The 4-7-8 Breath', area: 'Mind', mins: 2, days: 3, kind: 'breath',
    breath: { cycles: 4, phases: [B('Breathe in', 4, 'in'), B('Hold', 7, 'hold'), B('Whoosh out', 8, 'out')] },
    why: 'Adapted from yogic breathing and popularised by Dr Andrew Weil as a natural tranquilliser for the nervous system. Many people use it to fall asleep. Research is still limited, but the long exhale is well known to calm the body.',
    how: ['Rest the tip of your tongue behind your top front teeth.', 'Breathe in quietly through your nose for 4.', 'Hold for 7.', 'Breathe out through your mouth with a whoosh for 8.', 'Just 4 rounds. Lovely in bed with the lights off.'],
    note: 'If the hold makes you light-headed, shorten it or breathe normally.' },
  { id: 'nidra', icon: '🛌', title: 'Yoga Nidra', area: 'Mind', mins: 10, days: 3, kind: 'timer',
    timer: { mins: 10, cues: [[0, 'Lie on your back, arms by your sides, palms up. Close your eyes. You are going to rest deeply while staying aware.'], [30, 'Silently make a short, positive wish for yourself, like "I am at peace". Repeat it three times.'], [70, 'Now let your awareness jump around the body as each part is named: right hand thumb… fingers… palm… wrist… elbow… shoulder.'], [130, 'Left hand thumb… fingers… palm… wrist… elbow… shoulder.'], [190, 'Right foot… toes… ankle… knee… hip. Left foot… toes… ankle… knee… hip.'], [250, 'Back… belly… chest… throat… face… the top of your head. The whole body, resting.'], [320, 'Feel heaviness, as if sinking into the ground. Now lightness, as if floating.'], [400, 'Picture a calm, beautiful place. Rest there.'], [500, 'Repeat your wish three more times.'], [560, 'Slowly notice the room. Wiggle your fingers and toes. Roll to your side before sitting up.']] },
    why: 'Yoga nidra, "yogic sleep", is a guided practice of deep rest while staying aware. It is also known as NSDR (non-sleep deep rest). Early studies suggest it can ease stress and improve sleep quality.',
    how: ['Lie down somewhere comfortable and warm. A blanket helps.', 'Follow the prompts as they appear.', 'If you fall asleep, that’s fine too.'] },
  { id: 'review', icon: '📜', title: 'The Evening Review', area: 'Soul', mins: 5, days: 3, kind: 'reflect',
    prompt: 'Looking back over today: What went well? Where did I fall short, and what would I do differently? What am I grateful for?',
    why: 'Two thousand years ago, the Stoic philosopher Seneca described reviewing each day before sleep, without harsh judgement, to learn and grow. Reflection like this helps turn experience into wisdom.',
    how: ['Be honest, but kind, like a wise friend.', 'Close with one thing you are grateful for, so you go to sleep on a good note.', 'Your review is saved privately in your Journal.'] },
 ] },

 { id: 'wild', icon: '🌿', name: 'Wild Wonder', sub: 'Nature, awe and the elements', steps: [
  { id: 'awe-walk', icon: '🌄', title: 'The Awe Walk', area: 'Soul', mins: 15, days: 3, kind: 'timer',
    timer: { mins: 15, cues: [[0, 'Set off somewhere with a bit of nature, or interesting sights. Leave your worries at the door.'], [60, 'Look around with fresh eyes, as if you were seeing everything for the first time.'], [240, 'Notice the vast: the sky, the clouds, the trees, the horizon.'], [480, 'Notice the tiny: a leaf’s veins, moss, a raindrop, a bird.'], [720, 'Let yourself feel small in a good way, part of something much bigger.'], [870, 'Head home slowly. What filled you with wonder today?']] },
    why: 'In a 2020 study, older adults who took a weekly 15-minute "awe walk" for eight weeks felt more joy and gratitude, and less distress, than those who took ordinary walks.',
    how: ['Go anywhere: a park, a woodland, a beach, even an interesting street.', 'Walk without headphones.', 'The timer will chime with gentle prompts.'] },
  { id: 'forest', icon: '🌲', title: 'Forest Bathing', area: 'Body', mins: 20, days: 1, kind: 'do',
    why: 'Shinrin-yoku, "forest bathing", began in Japan in the 1980s. Studies there found that time among trees lowered stress hormones, pulse and blood pressure compared with time in the city.',
    how: ['Find some trees: a wood, a park or a tree-lined path.', 'Wander slowly for at least 20 minutes, with no goal.', 'Use all your senses: touch bark, smell the earth, listen to the leaves.', 'Sit for a while if you can.', 'Tap "I did it today" afterwards.'] },
  { id: 'sky', icon: '🌠', title: 'Sky Gazing', area: 'Mind', mins: 10, days: 2, kind: 'do',
    why: 'Sky gazing is an old Tibetan meditation: resting the mind in the vastness of the sky. Looking at the stars or open sky is a natural source of awe, which research links with feeling calmer and more connected.',
    how: ['Lie or sit outside where you can see open sky, by day or by night.', 'Let your gaze rest softly on the sky, with no focus.', 'Let thoughts drift through like clouds, without following them.', 'Stay for about 10 minutes.', 'Tap "I did it today" afterwards.'] },
  { id: 'cool', icon: '💧', title: 'The Cool Water Finish', area: 'Body', mins: 1, days: 3, kind: 'do',
    why: 'In a Dutch study of 3,000 people, those who ended their warm shower with 30 to 90 seconds of cold water had about 29% fewer days off sick. Many people find it leaves them energised and alert.',
    how: ['At the end of your normal warm shower, turn the water to cool.', 'Start with just 10 to 15 seconds, and build up to 30 or more.', 'Breathe slowly and steadily through it.', 'Tap "I did it today" afterwards.'],
    note: 'Not suitable if you have a heart condition, high blood pressure, Raynaud’s, or are pregnant, unless your doctor says it’s OK. Never swim in cold open water alone.' },
 ] },

 { id: 'light', icon: '✨', name: 'Inner Light', sub: 'Stillness, meaning and spirit', steps: [
  { id: 'nadi', icon: '🌗', title: 'Alternate Nostril Breathing', area: 'Mind', mins: 4, days: 3, kind: 'breath',
    breath: { mins: 4, phases: [B('In through the left', 4, 'in'), B('Out through the right', 6, 'out'), B('In through the right', 4, 'in'), B('Out through the left', 6, 'out')] },
    why: 'Nadi shodhana is a classic yogic practice said to balance body and mind. Small studies suggest it can lower blood pressure and anxiety and help focus.',
    how: ['Sit tall. Rest your left hand in your lap.', 'Use your right thumb to close your right nostril, and your ring finger to close the left.', 'Close the right, and breathe in through the left. Close the left, open the right, and breathe out.', 'Breathe in through the right. Close it, open the left, and breathe out. That’s one round.', 'Follow the orb’s words.'],
    note: 'Skip this one if your nose is blocked. Coherent breathing is a lovely alternative.' },
  { id: 'trataka', icon: '🕯️', title: 'Candle Gazing', area: 'Soul', mins: 5, days: 3, kind: 'timer',
    timer: { mins: 5, cues: [[0, 'Sit about an arm’s length from a candle, with the flame at eye level. Dim the lights.'], [20, 'Gaze softly at the flame. Blink when you need to.'], [90, 'If your mind wanders, gently return to the flame.'], [180, 'Close your eyes. Watch the afterglow of the flame in your mind’s eye.'], [220, 'When it fades, open your eyes and gaze at the flame again.'], [285, 'Close your eyes and rest in the stillness.']] },
    why: 'Trataka, steady gazing, is an ancient yoga practice for concentration. Small studies suggest it may improve attention and memory, and many find it beautifully calming.',
    how: ['Use a candle in a safe holder, away from anything that could catch fire. Never leave it unattended.', 'No candle? Gaze at a dot on the wall, or a battery candle.', 'Follow the prompts.'],
    note: 'Not suitable if you have epilepsy or eye problems. Look away whenever you need to.' },
  { id: 'ikigai', icon: '🧭', title: 'Your Values and Ikigai', area: 'Soul', mins: 15, days: 1, kind: 'reflect',
    prompt: 'What do I love? What am I good at? What does the world need that I can offer? Which three values matter most to me (for example kindness, honesty, family, freedom, creativity)?',
    why: 'Ikigai is a Japanese idea meaning "a reason for being". Having a sense of purpose is linked in research with better health, wellbeing and even a longer life.',
    how: ['Take your time. There are no wrong answers.', 'Look for where your answers overlap: that’s your ikigai.', 'Choose your three values and keep them close.', 'Your answers are saved privately in your Journal.'] },
  { id: 'silence', icon: '🌌', title: 'Sitting in Silence', area: 'Mind', mins: 10, days: 3, kind: 'timer',
    timer: { mins: 10, cues: [[0, 'Sit comfortably and close your eyes. Let your breath be natural.'], [30, 'Rest your attention on your breath for a while.'], [150, 'Now let your awareness open wide, like the sky. Sounds, sensations, thoughts all come and go.'], [300, 'You are the sky. Everything else is just the weather.'], [450, 'Simply be. Nothing to do, nowhere to go.'], [570, 'Slowly let your eyes open. Carry this stillness with you.']] },
    why: 'Open awareness is where many meditation traditions lead: simply being present, without effort. Regular meditation is linked with lower stress, better focus and greater calm. You have arrived at the top of the ladder.',
    how: ['A quiet place, a comfortable seat, 10 minutes.', 'The timer will chime softly at the end.', 'This is the summit, and a practice for life.'] },
 ] },
];

// Small daily suggestions shown on Home and the Path page, one each day.
const SPARKS = [
  ['Mind', 'Take three slow breaths before you pick up your phone this morning.'], ['Body', 'Drink a full glass of water as soon as you wake up.'],
  ['Soul', 'Send a message to someone you haven’t spoken to in a while.'], ['Body', 'Step outside and look at the sky for one full minute.'],
  ['Mind', 'Do one everyday task (brushing teeth, washing up) with total attention.'], ['Soul', 'Say thank you to someone, and tell them why.'],
  ['Body', 'Stand up and stretch every hour today.'], ['Mind', 'Notice five things you can see, four you can hear and three you can feel.'],
  ['Soul', 'Pay a stranger a genuine compliment.'], ['Body', 'Take the stairs instead of the lift today.'],
  ['Mind', 'Before lunch, take three cyclic sighs: double breath in, long sigh out.'], ['Soul', 'Write down one thing you love about yourself.'],
  ['Body', 'Eat one meal today slowly, with no screens.'], ['Mind', 'Leave your phone in another room for one hour.'],
  ['Soul', 'Listen to a piece of music that moves you, with your eyes closed.'], ['Body', 'Go for a ten-minute walk after a meal.'],
  ['Mind', 'Hum your favourite tune for a minute. Feel the buzz.'], ['Soul', 'Look at an old photo that makes you smile.'],
  ['Body', 'Get your hands in soil, or touch a tree.'], ['Mind', 'Write down what’s worrying you, then one small step you could take.'],
  ['Soul', 'Do something kind and tell nobody.'], ['Body', 'Go to bed 20 minutes earlier tonight.'],
  ['Mind', 'Unclench your jaw and drop your shoulders. Do it again later.'], ['Soul', 'Watch a sunrise or a sunset.'],
  ['Body', 'Dance to one song, like nobody is watching.'], ['Mind', 'Read a few pages of a good book instead of scrolling.'],
  ['Soul', 'Forgive one small thing, in someone else or yourself.'], ['Body', 'Finish your shower with ten seconds of cool water.'],
  ['Mind', 'Spend five minutes doing absolutely nothing.'], ['Soul', 'Ask someone how they really are, and listen.'],
];

const FOCUS = [['calm', '🕊️', 'A calmer mind'], ['sleep', '🌙', 'Better sleep'], ['energy', '⚡', 'More energy'], ['kind', '💗', 'Kindness to myself'], ['meaning', '🧭', 'Deeper meaning'], ['strong', '💪', 'A stronger body']];
const FOCUS_REALMS = { calm: ['roots', 'breath'], sleep: ['rest'], energy: ['temple', 'wild'], kind: ['heart'], meaning: ['light', 'heart'], strong: ['temple'] };
const TIMES = { morning: ['🌅', 'Morning', '08:00'], midday: ['☀️', 'Midday', '12:30'], evening: ['🌙', 'Evening', '19:30'] };

const RANKS = [[0, '✧', 'Stardust'], [40, '✦', 'Spark'], [120, '🌟', 'Glimmer'], [250, '🌙', 'Moonbeam'], [450, '⭐', 'Starlight'], [700, '☄️', 'Comet'], [1000, '✨', 'Constellation'], [1400, '🌌', 'Nebula'], [1900, '💫', 'Supernova'], [2500, '🪐', 'Galaxy']];
const STARS = { learn: 5, practice: 10, master: 30, realm: 60, spark: 3, welcome: 10 };
const BADGES = [
  ['first', '🌠', 'First Light', 'Your first practice'],
  ...REALMS.map((r, i) => ['realm-' + r.id, r.icon, r.name, 'Realm ' + (i + 1) + ' complete']),
  ['streak3', '🔥', 'Kindling', '3 days in a row'], ['streak7', '🔥', 'Steady Flame', '7 days in a row'], ['streak30', '☀️', 'Inner Sun', '30 days in a row'],
  ['p25', '🌿', 'Devoted', '25 practices'], ['p100', '🌳', 'Deep Roots', '100 practices'], ['spark7', '⚡', 'Spark Catcher', '7 daily sparks'],
  ['radiant', '👑', 'Radiant', 'The whole Starlit Path mastered'],
];

/* ================= State ================= */
REALMS.forEach(r => r.steps.forEach(s => { s.realm = r.id; }));
const STEPS = REALMS.flatMap(r => r.steps);
const stepById = id => STEPS.find(s => s.id === id);
const realmOf = s => REALMS.find(r => r.id === s.realm);

S.path = Object.assign({ onboarded: false, later: '', focus: [], time: 'morning', sound: true, stars: 0, read: {}, done: {}, days: [], sparks: [], badges: {}, practices: 0, log: [] }, store.get('path', {}));
KEYS.push('path');
const P = () => S.path;
const savePath = () => save('path');

const doneDays = id => (P().done[id] || []);
const mastered = s => doneDays(s.id).length >= s.days;
const unlocked = s => { const i = STEPS.indexOf(s); return i === 0 || mastered(STEPS[i - 1]); };
const doneToday = s => doneDays(s.id).includes(today());
const nextStep = () => STEPS.find(s => !mastered(s)) || null;
const masteredCount = () => STEPS.filter(mastered).length;
const rankOf = n => { let r = RANKS[0], i = 0; RANKS.forEach((x, j) => { if (n >= x[0]) { r = x; i = j; } }); return { icon: r[1], name: r[2], at: r[0], next: RANKS[i + 1] || null }; };
function pathStreak() {
  const set = new Set(P().days); let k = set.has(today()) ? today() : addDays(today(), -1), n = 0;
  while (set.has(k)) { n++; k = addDays(k, -1); }
  return n;
}
const sparkOfDay = (k = today()) => SPARKS[Math.abs(daysBetween('2026-01-01', k)) % SPARKS.length];

function award(n, why) {
  P().stars += n; P().log.unshift({ d: today(), n, why }); P().log = P().log.slice(0, 60);
}
function badge(id) {
  if (P().badges[id]) return null;
  P().badges[id] = today();
  return BADGES.find(b => b[0] === id);
}

// Count a practice for today. Returns a list of what was earned.
function practise(s) {
  const got = [];
  if (doneToday(s)) return got;
  const wasMastered = mastered(s);
  (P().done[s.id] = P().done[s.id] || []).push(today());
  P().practices++;
  award(STARS.practice, s.title); got.push(`+${STARS.practice} ✦ practice`);
  if (!P().days.includes(today())) P().days.push(today());
  const b1 = badge('first'); if (b1) got.push(`${b1[1]} ${b1[2]}`);
  const st = pathStreak();
  [[3, 'streak3', 15], [7, 'streak7', 50], [30, 'streak30', 200]].forEach(([n, id, bonus]) => { if (st >= n) { const b = badge(id); if (b) { award(bonus, b[2]); got.push(`${b[1]} ${b[2]} +${bonus} ✦`); } } });
  [[25, 'p25'], [100, 'p100']].forEach(([n, id]) => { if (P().practices >= n) { const b = badge(id); if (b) got.push(`${b[1]} ${b[2]}`); } });
  if (!wasMastered && mastered(s)) {
    award(STARS.master, 'Mastered ' + s.title); got.push(`🏅 Mastered! +${STARS.master} ✦`);
    const r = realmOf(s);
    if (r.steps.every(x => mastered(x))) { const b = badge('realm-' + r.id); if (b) { award(STARS.realm, r.name + ' complete'); got.push(`${r.icon} ${r.name} complete! +${STARS.realm} ✦`); } }
    if (STEPS.every(mastered)) { const b = badge('radiant'); if (b) got.push('👑 Radiant: the whole path!'); }
  }
  savePath();
  return got;
}

/* ================= Sound, buzz and keeping the screen on ================= */
let audio = null, wake = null;
function chime(freq = 528, len = 1.4, vol = .12) {
  if (!P().sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime;
    [1, 2.01].forEach((m, i) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine'; o.frequency.value = freq * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol / (i + 1), t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + .05);
    });
  } catch {}
}
const keepAwake = async on => { try { if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); else if (!on && wake) { await wake.release(); wake = null; } } catch {} };

/* ================= The practice player ================= */
let RUN = null;
const speed = () => window.__pathSpeed || 1;   // only changed when testing
const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const ORB = { in: .86, in2: 1, out: .5, hum: .5, hold: null };

function playerHTML(s) {
  const top = `<div class="pp-sub">${AREA[s.area]} ${esc(s.area)} · ${s.mins} min</div>`;
  const soundBtn = `<button class="ghost tiny pp-sound" data-do="pathSound" aria-label="Sound on or off">${P().sound ? '🔔' : '🔕'}</button>`;
  let stage = '';
  if (s.kind === 'breath') stage = `<div class="pp-orb-wrap"><div class="pp-orb" id="ppOrb"></div><div class="pp-orb-text"><b id="ppLabel">Ready</b><span id="ppCount"></span></div></div>`;
  else if (s.kind === 'routine') stage = `<div class="pp-move"><div class="pp-big" id="ppMove">${esc(s.routine[0][0])}</div><div class="pp-tip" id="ppTip">${esc(s.routine[0][2])}</div><div class="pp-clock" id="ppCount">${mmss(s.routine[0][1])}</div><div class="pp-next" id="ppNext">${s.routine[1] ? 'Next: ' + esc(s.routine[1][0]) : ''}</div></div>`;
  else stage = `<div class="pp-timer"><div class="ring pp-ring" id="ppRing" style="--p:0"><div><b id="ppCount">${mmss(s.timer.mins * 60)}</b><small>LEFT</small></div></div><div class="pp-cue" id="ppCue">${esc(s.timer.cues[0][1])}</div></div>`;
  return `${top}${stage}<div class="pp-meta" id="ppMeta">${s.kind === 'routine' ? `${s.routine.length} moves · ${mmss(s.routine.reduce((a, m) => a + m[1], 0))}` : s.kind === 'breath' ? (s.breath.cycles ? `${s.breath.cycles} rounds` : `${s.breath.mins} minutes`) : `${s.timer.mins} minutes`}</div>
    <div class="row pp-ctrl"><button id="ppGo" data-do="pathGo" data-id="${s.id}">▶ Begin</button>${soundBtn}</div>`;
}

function stopRun() { if (RUN) { clearInterval(RUN.timer); RUN = null; keepAwake(false); } }
const closePopupBeforePath = closePopup;
closePopup = function (...a) { stopRun(); return closePopupBeforePath(...a); };

function startRun(s) {
  stopRun();
  RUN = { s, t0: performance.now(), last: -1, timer: null };
  keepAwake(true); chime(396, 1.8);
  const btn = $('#ppGo'); if (btn) { btn.textContent = '■ Stop'; btn.dataset.do = 'pathStop'; btn.classList.add('ghost'); }
  let total, plan;
  if (s.kind === 'breath') {
    const L = s.breath.phases.reduce((a, p) => a + p[1], 0);
    const cycles = s.breath.cycles || Math.max(1, Math.round(s.breath.mins * 60 / L));
    total = cycles * L; plan = { L, cycles };
  } else if (s.kind === 'routine') { total = s.routine.reduce((a, m) => a + m[1], 0); }
  else total = s.timer.mins * 60;
  RUN.total = total;
  const orb = $('#ppOrb'); if (orb) { orb.style.transition = 'transform 1s ease'; orb.style.transform = 'scale(.5)'; }
  RUN.timer = setInterval(() => {
    if (!RUN) return;
    const e = (performance.now() - RUN.t0) / 1000 * speed();
    if (e >= total) { finishRun(s); return; }
    const meta = $('#ppMeta');
    if (s.kind === 'breath') {
      const c = Math.floor(e / plan.L); let w = e - c * plan.L, i = 0;
      while (w >= s.breath.phases[i][1]) { w -= s.breath.phases[i][1]; i++; }
      const ph = s.breath.phases[i], key = c * 100 + i;
      if (key !== RUN.last) {
        RUN.last = key;
        $('#ppLabel').textContent = ph[0];
        const o = $('#ppOrb'), size = ORB[ph[2]];
        if (o) { o.className = 'pp-orb ' + ph[2]; if (size !== null) { o.style.transition = `transform ${ph[1] / speed()}s ease-in-out`; o.style.transform = `scale(${size})`; } }
        chime(ph[2] === 'hold' ? 440 : /in/.test(ph[2]) ? 528 : 396, .9, .07); buzz(10);
      }
      $('#ppCount').textContent = Math.ceil(ph[1] - w);
      if (meta) meta.textContent = `Round ${c + 1} of ${plan.cycles} · ${mmss(total - e)} left`;
    } else if (s.kind === 'routine') {
      let w = e, i = 0;
      while (w >= s.routine[i][1]) { w -= s.routine[i][1]; i++; }
      const m = s.routine[i];
      if (i !== RUN.last) {
        RUN.last = i;
        $('#ppMove').textContent = m[0]; $('#ppTip').textContent = m[2];
        $('#ppNext').textContent = s.routine[i + 1] ? 'Next: ' + s.routine[i + 1][0] : 'Last one!';
        if (i > 0) { chime(m[0] === 'Rest' ? 396 : 528, 1, .1); buzz([20, 60, 20]); }
      }
      $('#ppCount').textContent = mmss(m[1] - w);
      if (meta) meta.textContent = `Move ${i + 1} of ${s.routine.length} · ${mmss(total - e)} left`;
    } else {
      const cues = s.timer.cues; let i = 0;
      cues.forEach((c, j) => { if (e >= c[0]) i = j; });
      if (i !== RUN.last) { RUN.last = i; $('#ppCue').textContent = cues[i][1]; if (i > 0) { chime(480, 1.2, .07); buzz(15); } }
      $('#ppCount').textContent = mmss(total - e);
      const r = $('#ppRing'); if (r) r.style.setProperty('--p', Math.round(e / total * 100));
      if (meta) meta.textContent = `${s.timer.mins} minutes`;
    }
  }, 100);
}

function finishRun(s) {
  stopRun();
  chime(528, 2.2, .12); setTimeout(() => chime(660, 2.2, .1), 350); setTimeout(() => chime(792, 2.6, .09), 700);
  const got = practise(s);
  openPopup(`${s.icon} ${esc(s.title)}`, completeHTML(s, got));
  celebrate(); buzz([30, 80, 30]);
  drawAll();
}

function completeHTML(s, got) {
  const d = doneDays(s.id).length, nxt = nextStep();
  return `<div class="pp-done"><div class="pp-done-star">✦</div><h3>Beautifully done</h3>
    ${got.length ? `<div class="pp-got">${got.map(g => `<span class="chip">${esc(g)}</span>`).join('')}</div>` : `<p class="muted">Already counted today, so no extra stars, but every practice still counts for you.</p>`}
    <p class="muted">${mastered(s) ? '🏅 You have mastered this practice. Keep it in your life whenever you need it.' : `Day ${d} of ${s.days}. Come back on another day to keep going.`}</p>
    ${nxt && nxt.id !== s.id && unlocked(nxt) && mastered(s) ? `<button class="wide" data-do="pathOpen" data-id="${nxt.id}">Next step: ${nxt.icon} ${esc(nxt.title)} ›</button>` : ''}
    <button class="ghost wide mt" data-do="pathClose">Close</button></div>`;
}

/* ================= Page: 🌟 Path ================= */
const dots = s => Array.from({ length: s.days }, (_, i) => `<i class="${i < doneDays(s.id).length ? 'on' : ''}"></i>`).join('');
function stepRow(s) {
  const open = unlocked(s), m = mastered(s), now = nextStep() === s;
  const state = m ? '<span class="ps-state done">🏅</span>' : !open ? '<span class="ps-state">🔒</span>' : doneToday(s) ? '<span class="ps-state today">✓ today</span>' : `<span class="ps-dots">${dots(s)}</span>`;
  return `<button class="ps-row ${open ? '' : 'locked'} ${now ? 'now' : ''} ${m ? 'mastered' : ''}" data-do="pathOpen" data-id="${s.id}">
    <span class="ps-icon">${open ? s.icon : '✧'}</span><span class="ps-main"><b>${esc(s.title)}</b><small>${AREA[s.area]} ${s.area} · ${s.mins} min${now && open ? ' · <em>your next step</em>' : ''}</small></span>${state}</button>`;
}
function realmCard(r, i) {
  const n = r.steps.filter(mastered).length, open = unlocked(r.steps[0]), forYou = P().focus.some(f => (FOCUS_REALMS[f] || []).includes(r.id));
  return `<div class="card pr-realm ${open ? '' : 'locked'}"><div class="pr-head"><span class="pr-icon">${r.icon}</span><div class="pr-title"><small>Realm ${i + 1}${forYou ? ' · <em>✦ for you</em>' : ''}</small><h2>${esc(r.name)}</h2><span class="muted">${esc(r.sub)}</span></div>
    <span class="pr-stars">${r.steps.map(s => `<i class="${mastered(s) ? 'on' : ''}">✦</i>`).join('')}</span></div>
    ${r.steps.map(stepRow).join('')}
    ${n === r.steps.length ? `<div class="pr-complete">${r.icon} Realm complete</div>` : ''}</div>`;
}
function todayCard() {
  const s = nextStep(), sp = sparkOfDay(), sparkDone = P().sparks.includes(today());
  const main = !s ? `<div class="pt-next"><b>👑 You have mastered the whole Starlit Path.</b><p class="muted">Keep shining: return to any practice whenever you like. Each new day you practise still earns stars.</p></div>`
    : `<button class="pt-next" data-do="pathOpen" data-id="${s.id}"><span class="pt-icon">${s.icon}</span><span class="ps-main"><small>${doneToday(s) ? 'Done today ✓ · come back tomorrow' : 'Today’s practice'}</small><b>${esc(s.title)}</b><small>${realmOf(s).icon} ${esc(realmOf(s).name)} · ${s.mins} min · day ${Math.min(doneDays(s.id).length + (doneToday(s) ? 0 : 1), s.days)} of ${s.days}</small></span><span class="chev">›</span></button>`;
  return `<div class="card pt-card"><h2>✦ Today on your path</h2>${main}
    <div class="pt-spark ${sparkDone ? 'done' : ''}"><span>⚡</span><div><small>Daily spark · ${AREA[sp[0]]} ${sp[0]}</small><div>${esc(sp[1])}</div></div>
      ${sparkDone ? '<span class="ps-state today">✓</span>' : `<button class="fit small" data-do="pathSpark">Done +${STARS.spark}</button>`}</div></div>`;
}
function badgesCard() {
  const have = Object.keys(P().badges).length;
  return `<div class="card"><h2>🏆 Milestones <small class="muted">${have} of ${BADGES.length}</small></h2><div class="pb-grid">
    ${BADGES.map(b => `<div class="pb ${P().badges[b[0]] ? 'on' : ''}" title="${esc(b[3])}"><span>${b[1]}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`).join('')}</div></div>`;
}
views.path = () => {
  const p = P(), rk = rankOf(p.stars), pct = masteredCount() / STEPS.length * 100;
  if (!p.onboarded) return `<div class="card pw-card"><div class="pw-hero">🌟</div><h2>The Starlit Path</h2>
    <p>A gentle ladder of <b>28 practices</b> for mind, body and soul, from simple breathing to ancient practices like qigong, loving-kindness and yoga nidra.</p>
    <p>Learn one step at a time. Practise it on a few different days to master it, and the next step unlocks. Earn ✦ stars, rise through the ranks and collect milestones as you go.</p>
    <button class="wide" data-do="pathWelcome">✨ Begin my path</button></div>`;
  const toNext = rk.next ? `${rk.next[0] - p.stars} ✦ to ${rk.next[1]} ${rk.next[2]}` : 'Highest rank reached';
  return `${hero(ring('path', pct, `${masteredCount()}/${STEPS.length}`, 'MASTERED'), `${rk.icon} ${rk.name}`,
      `<div class="muted">${toNext}</div>
       <div class="chips"><span class="chip">✦ ${p.stars} stars</span><span class="chip">🔥 ${plural(pathStreak(), 'day')}</span><span class="chip">🏆 ${Object.keys(p.badges).length}</span></div>`)}
    ${todayCard()}
    ${REALMS.map(realmCard).join('')}
    ${badgesCard()}
    <div class="card"><h2>⚙️ My path</h2>
      <div class="muted small-text">Focus: ${p.focus.length ? p.focus.map(f => FOCUS.find(x => x[0] === f)).filter(Boolean).map(x => x[1] + ' ' + x[2]).join(', ') : 'none chosen'} · Practice time: ${TIMES[p.time][0]} ${TIMES[p.time][1]}</div>
      <button class="ghost wide mt" data-do="pathWelcome">Change my focus and time</button>
      <button class="ghost wide mt" data-do="pathReminder">📅 Daily reminder in my calendar</button>
      ${p.log.length ? `<details class="older mt"><summary>Recent stars</summary>${p.log.slice(0, 15).map(l => `<div class="pl-row"><span>${esc(l.why)}</span><b>+${l.n} ✦</b></div>`).join('')}</details>` : ''}</div>`;
};

/* ================= Step sheet ================= */
sheets.pathStep = st => {
  const s = stepById(st.id), r = realmOf(s), d = doneDays(s.id).length;
  const begin = s.kind === 'do' ? `<button class="wide" data-do="pathDid" data-id="${s.id}">${doneToday(s) ? '✓ Done today' : '✓ I did it today'}</button>`
    : s.kind === 'reflect' ? `<label class="label-small">${esc(s.prompt)}</label><textarea id="pathText" rows="7" placeholder="Write here…"></textarea><button class="wide" data-do="pathReflect" data-id="${s.id}">💾 Save to my journal${doneToday(s) ? '' : ` · +${STARS.practice} ✦`}</button>`
    : `<button class="wide pp-begin" data-do="pathPlay" data-id="${s.id}">▶ Begin practice</button><button class="ghost wide mt" data-do="pathDid" data-id="${s.id}">I practised without the timer ✓</button>`;
  return { title: `${s.icon} ${esc(s.title)}`, body: `
    <div class="pst-top"><span class="chip">${r.icon} ${esc(r.name)}</span><span class="chip">${AREA[s.area]} ${s.area}</span><span class="chip">⏱ ${s.mins} min</span></div>
    <div class="card pst-progress"><div class="ps-dots big">${dots(s)}</div><div class="muted small-text">${mastered(s) ? '🏅 Mastered. Practise any time you like.' : `Practise on ${plural(s.days, 'different day')} to master this step${d ? ` · ${d} done` : ''}${doneToday(s) ? ' · ✓ today' : ''}`}</div></div>
    <div class="card"><h3>Why it helps</h3><p>${esc(s.why)}</p>
      <h3>How to do it</h3><ol class="pst-how">${s.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
      ${s.note ? `<p class="pst-note">⚠️ ${esc(s.note)}</p>` : ''}</div>
    <div class="card">${begin}</div>
    <p class="muted small-text">General wellbeing information, not medical advice. Stop if anything feels wrong.</p>` };
};

/* ================= Welcome (start-up) ================= */
let ob = { step: 0, focus: [], time: 'morning' };
function welcomeHTML() {
  if (ob.step === 0) return `<div class="pw-pop"><div class="pw-hero">🌟</div>
    <p><b>Welcome to the Starlit Path.</b> A step-by-step journey through proven and time-honoured ways of looking after your mind, body and soul.</p>
    <ul class="pw-list"><li>🌬️ Breathwork and meditation</li><li>🧘 Gentle movement, strength and qigong</li><li>💗 Kindness, gratitude and meaning</li><li>🌿 Nature, rest and wonder</li></ul>
    <p class="muted">Each step takes just a few minutes. Master it, and the next one unlocks. Earn ✦ stars, ranks and milestones along the way.</p>
    <button class="wide" data-do="pathOb" data-v="1">Let's begin ›</button><button class="ghost wide mt" data-do="pathLater">Maybe later</button></div>`;
  if (ob.step === 1) return `<div class="pw-pop"><p><b>What would you most like more of?</b> Choose up to two.</p>
    <div class="pw-focus">${FOCUS.map(f => `<button class="pick ${ob.focus.includes(f[0]) ? 'sel' : ''}" data-do="pathFocus" data-v="${f[0]}"><span>${f[1]}</span>${f[2]}</button>`).join('')}</div>
    <p class="muted small-text">We'll mark the realms that suit you with ✦.</p>
    <button class="wide" data-do="pathOb" data-v="2">Next ›</button></div>`;
  return `<div class="pw-pop"><p><b>When would you like to practise?</b></p>
    <div class="pw-focus">${Object.entries(TIMES).map(([k, t]) => `<button class="pick ${ob.time === k ? 'sel' : ''}" data-do="pathTime" data-v="${k}"><span>${t[0]}</span>${t[1]}</button>`).join('')}</div>
    <button class="ghost wide" data-do="pathReminder">📅 Add a daily reminder to my calendar</button>
    <button class="wide mt" data-do="pathObDone">✨ Start my path${P().onboarded ? '' : ` · +${STARS.welcome} ✦`}</button></div>`;
}
const openWelcome = () => { ob = { step: 0, focus: [...P().focus], time: P().time }; if (P().onboarded) ob.step = 1; openPopup('🌟 The Starlit Path', welcomeHTML()); };

function reminderIcs() {
  const t = TIMES[ob.time || P().time] || TIMES.morning, [hh, mm] = t[2].split(':');
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Starlit Living//EN', 'BEGIN:VEVENT',
    `UID:starlit-path-daily@starlitliving`, `DTSTAMP:${stamp}`, `DTSTART:${today().replace(/-/g, '')}T${hh}${mm}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY',
    'SUMMARY:🌟 Starlit Path: today’s practice', 'DESCRIPTION:A few minutes for your mind and body. Open Starlit Living.',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your Starlit Path practice', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].join(String.fromCharCode(13, 10));
  download('starlit-path-reminder.ics', ics, 'text/calendar');
}

/* ================= Actions ================= */
const gotToast = got => toast(got.length ? '✨ ' + got.join(' · ') : 'Already counted today. Lovely to practise again!');
Object.assign(actions, {
  pathOpen: d => {
    const s = stepById(d.id); if (!s) return true;
    if (!unlocked(s)) { const i = STEPS.indexOf(s); toast(`🔒 Master "${STEPS[i - 1].title}" first to unlock this.`); return true; }
    if (ui.popup) closePopup();
    if (!P().read[s.id]) { P().read[s.id] = today(); award(STARS.learn, 'Learned ' + s.title); savePath(); setTimeout(() => toast(`📖 +${STARS.learn} ✦ for learning something new`), 400); }
    openSheet({ type: 'pathStep', id: s.id });
  },
  pathPlay: d => { const s = stepById(d.id); openPopup(`${s.icon} ${esc(s.title)}`, playerHTML(s)); return true; },
  pathGo: d => { startRun(stepById(d.id)); return true; },
  pathStop: () => { stopRun(); closePopup(); toast('Stopped. Begin again whenever you’re ready.'); return true; },
  pathSound: (d, el) => { P().sound = !P().sound; savePath(); el.textContent = P().sound ? '🔔' : '🔕'; if (P().sound) chime(528, .8, .08); return true; },
  pathClose: () => { closePopup(); },
  pathDid: d => { const s = stepById(d.id); const got = practise(s); if (got.length) celebrate(); gotToast(got); },
  pathReflect: d => {
    const s = stepById(d.id), txt = ($('#pathText') || {}).value || '';
    if (!txt.trim()) { toast('Write a few words first.'); return true; }
    S.journal.push({ id: uid(), date: today(), mood: 0, intention: s.title, text: [s.icon + ' ' + s.title, s.prompt, '', txt.trim()].join(String.fromCharCode(10)) }); save('journal');
    const got = practise(s); if (got.length) celebrate(); gotToast(['📓 Saved to Journal', ...got]);
  },
  pathSpark: () => {
    if (P().sparks.includes(today())) return true;
    P().sparks.push(today()); award(STARS.spark, 'Daily spark');
    const got = [`⚡ +${STARS.spark} ✦`];
    if (P().sparks.length >= 7) { const b = badge('spark7'); if (b) got.push(`${b[1]} ${b[2]}`); }
    savePath(); sparkleAt(innerWidth / 2, innerHeight / 2, 16, 80); toast(got.join(' · '));
  },
  pathWelcome: () => { openWelcome(); return true; },
  pathOb: d => { ob.step = +d.v; refreshPopup(welcomeHTML()); return true; },
  pathFocus: d => { const i = ob.focus.indexOf(d.v); if (i >= 0) ob.focus.splice(i, 1); else { ob.focus.push(d.v); if (ob.focus.length > 2) ob.focus.shift(); } refreshPopup(welcomeHTML()); return true; },
  pathTime: d => { ob.time = d.v; refreshPopup(welcomeHTML()); return true; },
  pathReminder: () => { reminderIcs(); toast('📅 Open the file to add the daily reminder to your calendar.'); return true; },
  pathLater: () => { P().later = today(); savePath(); closePopup(); },
  pathObDone: () => {
    const first = !P().onboarded;
    Object.assign(P(), { onboarded: true, focus: ob.focus, time: ob.time });
    if (first) award(STARS.welcome, 'Welcome to the path');
    savePath(); closePopup(); celebrate();
    toast(first ? `🌟 Your path begins! +${STARS.welcome} ✦` : '✨ Saved');
    show('path');
  },
});

/* ================= Home card ================= */
const homeViewBeforePath = views.home;
views.home = () => {
  const h = homeViewBeforePath(), p = P(), s = nextStep(), rk = rankOf(p.stars);
  const card = !p.onboarded
    ? `<button class="card tile-card ph-card" data-do="pathWelcome"><span class="tile-icon">🌟</span><span class="tile-main"><span class="tile-label">The Starlit Path</span><span class="tile-sub">28 steps to a brighter mind, body and soul. Tap to begin.</span></span><span class="chev">›</span></button>`
    : `<button class="card tile-card ph-card" data-do="${s ? 'pathOpen' : 'pathHome'}" data-id="${s ? s.id : ''}"><span class="tile-icon">${s ? s.icon : '👑'}</span><span class="tile-main"><span class="tile-label">${s ? esc(s.title) : 'Starlit Path mastered'}</span>
       <span class="tile-sub">🌟 Starlit Path · ${s ? (doneToday(s) ? '✓ done today · ' : 'today · ') + `day ${Math.min(doneDays(s.id).length + (doneToday(s) ? 0 : 1), s.days)} of ${s.days}` : 'Keep shining'}</span>
       <span class="tile-sub">${rk.icon} ${rk.name} · ✦ ${p.stars}${pathStreak() ? ` · 🔥 ${pathStreak()}` : ''}</span></span><span class="chev">›</span></button>`;
  const at = h.indexOf('<div class="greet">'), end = at < 0 ? -1 : h.indexOf('</div>', at) + 6;
  return end > 5 ? h.slice(0, end) + card + h.slice(end) : card + h;
};
actions.pathHome = () => { show('path'); return true; };

/* ================= Add the page and its button ================= */
PAGES.splice(1, 0, { id: 'path', name: 'Starlit Path' });
$('#p-home').insertAdjacentHTML('afterend', '<section class="page fill" id="p-path" aria-label="Starlit Path"></section>');
$('#nav button[data-go="tracker"]').insertAdjacentHTML('beforebegin', '<button data-go="path"><span class="ico">🌟</span><span>Path</span></button>');
drawAll();
markNav(ui.page);

// The welcome appears once after the splash, until the person begins or says "maybe later" (then not again that day).
setTimeout(() => { if (!P().onboarded && P().later !== today() && !ui.popup && !ui.sheet) openWelcome(); }, 5200);

/* ================= Styles ================= */
document.head.insertAdjacentHTML('beforeend', `<style>
  .ph-card { border-color: rgba(47, 232, 207, .3); }
  .ph-card .tile-icon { font-size: 1.5rem; }
  .pw-card { text-align: center; }
  .pw-hero { font-size: 3rem; text-align: center; filter: drop-shadow(0 0 16px rgba(250, 224, 234, .6)); animation: hop 2.4s ease-in-out infinite; }
  .pw-pop p { margin: 8px 0; }
  .pw-list { list-style: none; padding: 0; margin: 10px 0; display: grid; gap: 6px; }
  .pw-list li { padding: 8px 12px; border-radius: 12px; background: rgba(255, 255, 255, .05); }
  .pw-focus { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 14px; }
  .pw-focus .pick { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 6px; font-size: .85rem; }
  .pw-focus .pick span { font-size: 1.5rem; }
  .pw-focus .pick.sel { background: var(--btn); color: #fff; box-shadow: 0 0 14px rgba(54, 233, 207, .5); }
  .pt-next { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 12px 14px; border-radius: 16px; font-weight: 400; color: var(--text); text-shadow: none;
    background: linear-gradient(180deg, rgba(62, 234, 212, .18), rgba(46, 232, 192, .05)); border: 1px solid rgba(47, 232, 207, .35); }
  .pt-icon { font-size: 1.8rem; }
  .ps-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .ps-main b { font-family: var(--serif); font-weight: 600; color: var(--gold-hi); }
  .ps-main small { font-size: .74rem; color: var(--muted); }
  .ps-main em { color: var(--orange); font-style: normal; }
  .pt-spark { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 10px 12px; border-radius: 14px; background: rgba(255, 255, 255, .04); font-size: .88rem; }
  .pt-spark > span:first-child { font-size: 1.3rem; }
  .pt-spark > div { flex: 1; min-width: 0; }
  .pt-spark small { color: var(--muted); font-size: .7rem; }
  .pt-spark.done { opacity: .7; }
  .pr-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .pr-icon { font-size: 1.9rem; filter: drop-shadow(0 0 8px rgba(47, 232, 207, .4)); }
  .pr-title { flex: 1; min-width: 0; }
  .pr-title h2 { margin: 0; }
  .pr-title small { color: var(--muted); font-size: .7rem; letter-spacing: .04em; }
  .pr-title small em { color: var(--orange); font-style: normal; }
  .pr-title .muted { font-size: .78rem; }
  .pr-stars i { font-style: normal; color: rgba(255, 255, 255, .18); font-size: 1rem; margin-left: 1px; }
  .pr-stars i.on { color: var(--orange); text-shadow: 0 0 8px rgba(47, 232, 207, .8); }
  .pr-realm.locked { opacity: .62; }
  .pr-complete { text-align: center; margin-top: 6px; font-family: var(--serif); color: var(--orange); }
  .ps-row { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; margin: 6px 0; padding: 10px 12px; border-radius: 14px; font-weight: 400; color: var(--text); text-shadow: none;
    background: rgba(22, 8, 40, .3); border: 1px solid rgba(230, 150, 182, .12); box-shadow: inset 0 2px 4px rgba(0, 0, 0, .2); }
  .ps-row.now { border-color: rgba(47, 232, 207, .6); box-shadow: 0 0 14px rgba(47, 232, 207, .25), inset 0 2px 4px rgba(0, 0, 0, .2); }
  .ps-row.locked { opacity: .55; }
  .ps-row.mastered .ps-main b { color: var(--orange); }
  .ps-icon { font-size: 1.3rem; width: 28px; text-align: center; }
  .ps-state { font-size: .8rem; color: var(--muted); white-space: nowrap; }
  .ps-state.today { color: var(--orange); font-weight: 700; }
  .ps-state.done { font-size: 1.1rem; }
  .ps-dots { display: inline-flex; gap: 4px; }
  .ps-dots i { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(47, 232, 207, .6); }
  .ps-dots i.on { background: var(--orange); box-shadow: 0 0 6px rgba(47, 232, 207, .8); }
  .ps-dots.big { justify-content: center; gap: 10px; margin-bottom: 8px; }
  .ps-dots.big i { width: 16px; height: 16px; }
  .pst-top { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .pst-progress { text-align: center; }
  .pst-how { padding-left: 20px; margin: 6px 0; }
  .pst-how li { margin: 6px 0; }
  .pst-note { padding: 10px 12px; border-radius: 12px; background: rgba(255, 180, 120, .1); border: 1px solid rgba(255, 180, 120, .3); font-size: .86rem; }
  .pb-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .pb { text-align: center; padding: 10px 4px; border-radius: 14px; background: rgba(255, 255, 255, .03); opacity: .38; filter: grayscale(1); }
  .pb.on { opacity: 1; filter: none; background: linear-gradient(180deg, rgba(62, 234, 212, .16), rgba(230, 150, 182, .06)); box-shadow: 0 0 12px rgba(47, 232, 207, .2); }
  .pb span { font-size: 1.6rem; display: block; }
  .pb b { display: block; font-size: .72rem; font-family: var(--serif); color: var(--gold-hi); }
  .pb small { display: block; font-size: .6rem; color: var(--muted); line-height: 1.2; }
  .pl-row { display: flex; justify-content: space-between; gap: 8px; font-size: .82rem; padding: 4px 0; border-bottom: 1px solid rgba(255, 255, 255, .05); }
  .pl-row b { color: var(--orange); white-space: nowrap; }
  /* player */
  .pp-sub { text-align: center; color: var(--muted); font-size: .8rem; margin-bottom: 8px; }
  .pp-orb-wrap { position: relative; width: 240px; height: 240px; margin: 4px auto 8px; display: grid; place-items: center; }
  .pp-orb { position: absolute; inset: 0; border-radius: 50%; transform: scale(.5);
    background: radial-gradient(circle at 40% 35%, rgba(190, 255, 240, .95), rgba(47, 232, 207, .75) 35%, rgba(150, 90, 200, .55) 70%, rgba(230, 150, 182, .25));
    box-shadow: 0 0 40px rgba(47, 232, 207, .55), 0 0 90px rgba(230, 150, 182, .35), inset 0 0 30px rgba(255, 255, 255, .35); }
  .pp-orb.hold { box-shadow: 0 0 55px rgba(230, 150, 182, .7), 0 0 100px rgba(47, 232, 207, .3), inset 0 0 30px rgba(255, 255, 255, .4); }
  .pp-orb.hum { animation: hum .18s linear infinite; }
  @keyframes hum { 50% { filter: brightness(1.15); } }
  .pp-orb-text { position: relative; text-align: center; color: #1b0b36; text-shadow: 0 0 8px rgba(255, 255, 255, .7); }
  .pp-orb-text b { display: block; font-family: var(--serif); font-size: 1.05rem; max-width: 150px; }
  .pp-orb-text span { display: block; font-size: 1.8rem; font-weight: 800; }
  .pp-move { text-align: center; padding: 10px 0; }
  .pp-big { font-family: var(--serif); font-size: 1.5rem; color: var(--gold-hi); }
  .pp-tip { margin: 8px 0; min-height: 3em; color: var(--text); }
  .pp-clock { font-size: 3rem; font-weight: 800; color: var(--orange); text-shadow: 0 0 18px rgba(47, 232, 207, .6); }
  .pp-next { color: var(--muted); font-size: .85rem; }
  .pp-timer { text-align: center; }
  .pp-ring { width: 150px; height: 150px; margin: 6px auto 12px; }
  .pp-cue { min-height: 4.5em; padding: 10px 12px; border-radius: 14px; background: rgba(255, 255, 255, .04); }
  .pp-meta { text-align: center; color: var(--muted); font-size: .8rem; margin: 8px 0; }
  .pp-ctrl { justify-content: center; }
  .pp-ctrl #ppGo { flex: 1; }
  .pp-sound { flex: 0 0 auto; font-size: 1.1rem; }
  .pp-done { text-align: center; }
  .pp-done-star { font-size: 3.4rem; color: var(--orange); text-shadow: 0 0 24px rgba(47, 232, 207, .9); animation: hop 1.6s ease-in-out infinite; }
  .pp-got { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 10px 0; }
  @media (prefers-reduced-motion: reduce) { .pp-orb { transition: none !important; } }
</style>`);
}
