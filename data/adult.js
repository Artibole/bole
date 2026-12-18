// Садржај за средњи ниво, у три корака (lvl 1 је најлакши).
// Фраза: [енглески, српски, (остали прихваћени одговори)].
window.PHRASES = [
  { id: 'basic', lvl: 1, name: 'Прве реченице', icon: '🌱', items: [
    ['I am tired.', 'Уморан сам.'],
    ['She is my sister.', 'Она је моја сестра.'],
    ['We are at home.', 'Ми смо код куће.', ['We are home.']],
    ['This is my friend.', 'Ово је мој пријатељ.'],
    ['I have a car.', 'Имам ауто.'],
    ['He has two children.', 'Он има двоје деце.', ['He has two kids.']],
    ['It is cold today.', 'Данас је хладно.', ['Today is cold.', 'Today it is cold.']],
    ['I am not hungry.', 'Нисам гладан.'],
    ['They are from Serbia.', 'Они су из Србије.'],
    ['My name is Marko.', 'Зовем се Марко.', ['I am Marko.']],
    ['The house is big.', 'Кућа је велика.'],
    ['I like coffee.', 'Волим кафу.']
  ] },
  { id: 'everyday', lvl: 1, name: 'Сваки дан', icon: '🏡', items: [
    ['I work every day.', 'Радим сваки дан.'],
    ['I live in Serbia.', 'Живим у Србији.'],
    ['She works in a shop.', 'Она ради у продавници.', ['She works in a store.']],
    ['I do not smoke.', 'Не пушим.'],
    ['We eat at home.', 'Једемо код куће.'],
    ['He likes football.', 'Он воли фудбал.', ['He likes soccer.']],
    ['I go to work by car.', 'Идем на посао колима.', ['I drive to work.']],
    ['I want a coffee.', 'Хоћу кафу.', ['I want coffee.']],
    ['She does not eat meat.', 'Она не једе месо.'],
    ['I read in the evening.', 'Читам увече.'],
    ['We have a small house.', 'Имамо малу кућу.'],
    ['I need help.', 'Треба ми помоћ.']
  ] },
  { id: 'ask', lvl: 1, name: 'Кратка питања', icon: '❓', items: [
    ['How are you?', 'Како си?'],
    ['What is your name?', 'Како се зовеш?'],
    ['Where do you live?', 'Где живиш?'],
    ['Do you speak English?', 'Да ли говориш енглески?'],
    ['How old are you?', 'Колико имаш година?'],
    ['What time is it?', 'Колико је сати?'],
    ['Where is the toilet?', 'Где је тоалет?', ['Where is the bathroom?']],
    ['How much is it?', 'Колико кошта?', ['How much does it cost?', 'How much is this?']],
    ['Is this your bag?', 'Да ли је ово твоја торба?'],
    ['Do you have children?', 'Да ли имаш децу?', ['Do you have kids?', 'Do you have any children?']],
    ['Can you help me?', 'Можеш ли да ми помогнеш?', ['Could you help me?']],
    ['What is this?', 'Шта је ово?']
  ] },
  { id: 'intro', lvl: 2, name: 'Упознавање', icon: '👋', items: [
    ['Nice to meet you.', 'Драго ми је што смо се упознали.', ['Pleased to meet you.']],
    ['Where are you from?', 'Одакле си?'],
    ['I am from Serbia.', 'Ја сам из Србије.', ['I come from Serbia.']],
    ['What do you do for a living?', 'Чиме се бавиш?', ['What do you do?']],
    ['I have been learning English for two years.', 'Учим енглески две године.', ['I have been studying English for two years.']],
    ['How long have you lived here?', 'Колико дуго живиш овде?', ['How long have you been living here?']],
    ['I live in a small town near Belgrade.', 'Живим у малом граду близу Београда.'],
    ['Could you speak more slowly, please?', 'Можете ли да говорите спорије, молим вас?', ['Can you speak more slowly, please?']],
    ['I did not understand that.', 'Нисам то разумео.'],
    ['What does this word mean?', 'Шта значи ова реч?'],
    ['How do you spell that?', 'Како се то пише?'],
    ['It was nice talking to you.', 'Било је лепо разговарати с тобом.']
  ] },
  { id: 'daily', lvl: 2, name: 'Свакодневица', icon: '☕', items: [
    ['I usually get up at seven.', 'Обично устајем у седам.', ['I usually wake up at seven.']],
    ['I have coffee before work.', 'Пијем кафу пре посла.', ['I drink coffee before work.']],
    ['What are you doing this weekend?', 'Шта радиш овог викенда?'],
    ['I am cooking dinner right now.', 'Управо кувам вечеру.', ['I am cooking dinner now.', 'I am making dinner right now.']],
    ['I went to bed late last night.', 'Синоћ сам касно легао.'],
    ['I need to do the shopping.', 'Морам да обавим куповину.', ['I have to do the shopping.']],
    ['We watched a good film yesterday.', 'Јуче смо гледали добар филм.', ['We watched a good movie yesterday.']],
    ['I do not have time today.', 'Данас немам времена.'],
    ['Can you help me with this?', 'Можеш ли да ми помогнеш око овога?'],
    ['I will call you tomorrow.', 'Позваћу те сутра.'],
    ['I have already eaten.', 'Већ сам јео.'],
    ['What time does it start?', 'У колико сати почиње?']
  ] },
  { id: 'travel', lvl: 3, name: 'Путовање', icon: '✈️', items: [
    ['I would like to book a room.', 'Желео бих да резервишем собу.', ['I would like to reserve a room.']],
    ['How much is a ticket to London?', 'Колико кошта карта до Лондона?', ['How much does a ticket to London cost?']],
    ['Where is the nearest bus stop?', 'Где је најближа аутобуска станица?'],
    ['What time does the train leave?', 'У колико сати полази воз?'],
    ['I have a reservation for two nights.', 'Имам резервацију за две ноћи.'],
    ['Is breakfast included?', 'Да ли је доручак укључен?'],
    ['My flight has been delayed.', 'Мој лет касни.', ['My flight is delayed.']],
    ['I have lost my passport.', 'Изгубио сам пасош.', ['I lost my passport.']],
    ['Could you take a photo of us?', 'Можете ли да нас сликате?', ['Can you take a photo of us?', 'Could you take a picture of us?']],
    ['How long does it take to get there?', 'Колико треба да се стигне тамо?'],
    ['Can I pay by card?', 'Могу ли да платим картицом?'],
    ['I am looking for the city centre.', 'Тражим центар града.', ['I am looking for the city center.']]
  ] },
  { id: 'food', lvl: 2, name: 'Ресторан и куповина', icon: '🍽️', items: [
    ['A table for two, please.', 'Сто за двоје, молим вас.'],
    ['Could we have the menu, please?', 'Можемо ли да добијемо јеловник, молим вас?', ['Can we have the menu, please?']],
    ['I would like a glass of water.', 'Желео бих чашу воде.'],
    ['What do you recommend?', 'Шта препоручујете?'],
    ['The bill, please.', 'Рачун, молим вас.', ['The check, please.']],
    ['How much does this cost?', 'Колико ово кошта?', ['How much is this?']],
    ['Do you have this in a bigger size?', 'Имате ли ово у већем броју?', ['Do you have this in a larger size?']],
    ['I am just looking, thank you.', 'Само гледам, хвала.'],
    ['Can I try this on?', 'Могу ли ово да пробам?'],
    ['It is too expensive for me.', 'Прескупо је за мене.'],
    ['I will take it.', 'Узећу то.'],
    ['Is there a supermarket near here?', 'Има ли супермаркет у близини?', ['Is there a supermarket nearby?']]
  ] },
  { id: 'work', lvl: 3, name: 'Посао', icon: '💼', items: [
    ['I work as an engineer.', 'Радим као инжењер.'],
    ['I have a meeting at ten.', 'Имам састанак у десет.'],
    ['Could you send me the document?', 'Можете ли да ми пошаљете документ?', ['Can you send me the document?']],
    ['I will finish it by Friday.', 'Завршићу то до петка.'],
    ['I am sorry I am late.', 'Извините што касним.', ['Sorry I am late.']],
    ['Let me check and get back to you.', 'Проверићу па ћу вам се јавити.'],
    ['I have been working here since 2020.', 'Радим овде од 2020.', ['I have worked here since 2020.']],
    ['Can we talk about it later?', 'Можемо ли да разговарамо о томе касније?'],
    ['I do not agree with that.', 'Не слажем се с тим.'],
    ['That is a good idea.', 'То је добра идеја.'],
    ['I am responsible for sales.', 'Задужен сам за продају.', ['I am in charge of sales.']],
    ['I am looking for a new job.', 'Тражим нови посао.']
  ] },
  { id: 'city', lvl: 2, name: 'У граду', icon: '🧭', items: [
    ['Excuse me, how do I get to the station?', 'Извините, како да стигнем до станице?'],
    ['Go straight and then turn left.', 'Идите право па скрените лево.'],
    ['It is on the right, next to the bank.', 'Са десне стране је, поред банке.'],
    ['Is it far from here?', 'Да ли је далеко одавде?'],
    ['It is about ten minutes on foot.', 'Око десет минута пешке.'],
    ['Which bus goes to the airport?', 'Који аутобус иде до аеродрома?'],
    ['Where can I buy a ticket?', 'Где могу да купим карту?'],
    ['I think I am lost.', 'Мислим да сам се изгубио.'],
    ['Can you show me on the map?', 'Можете ли да ми покажете на мапи?', ['Could you show me on the map?']],
    ['Please stop here.', 'Станите овде, молим вас.', ['Stop here, please.']],
    ['Is this seat free?', 'Да ли је ово место слободно?', ['Is this seat taken?']],
    ['The shop is closed on Sundays.', 'Продавница не ради недељом.']
  ] },
  { id: 'health', lvl: 3, name: 'Здравље', icon: '🩺', items: [
    ['I do not feel well.', 'Не осећам се добро.'],
    ['I have a headache.', 'Боли ме глава.'],
    ['I have had a cough for three days.', 'Кашљем већ три дана.'],
    ['I need to see a doctor.', 'Морам код лекара.', ['I have to see a doctor.']],
    ['Where is the nearest pharmacy?', 'Где је најближа апотека?'],
    ['I am allergic to penicillin.', 'Алергичан сам на пеницилин.'],
    ['How often should I take this?', 'Колико често треба да узимам ово?'],
    ['You should get some rest.', 'Требало би да се одмориш.', ['You should rest.']],
    ['Does it hurt here?', 'Да ли боли овде?'],
    ['I feel much better today.', 'Данас се осећам много боље.'],
    ['I would like to make an appointment.', 'Желео бих да закажем преглед.'],
    ['Please call an ambulance.', 'Молим вас, позовите хитну помоћ.', ['Call an ambulance, please.']]
  ] },
  { id: 'talk', lvl: 3, name: 'Разговор и мишљење', icon: '💬', items: [
    ['What do you think about it?', 'Шта мислиш о томе?', ['What do you think of it?']],
    ['I am not sure.', 'Нисам сигуран.'],
    ['I agree with you.', 'Слажем се с тобом.'],
    ['It depends on the weather.', 'Зависи од времена.'],
    ['I used to play football.', 'Некада сам играо фудбал.'],
    ['I am interested in history.', 'Занима ме историја.'],
    ['Have you ever been to London?', 'Да ли си икада био у Лондону?'],
    ['I have never tried it.', 'Никад то нисам пробао.'],
    ['I am looking forward to the holiday.', 'Радујем се одмору.'],
    ['What a pity!', 'Каква штета!', ['What a shame!']],
    ['Could you repeat that, please?', 'Можете ли то да поновите, молим вас?', ['Can you repeat that, please?']],
    ['Sorry, I did not catch that.', 'Извините, нисам то чуо.']
  ] }
];

// Граматика. Вежба: { q: реченица са ___, a: тачан одговор, o: понуђени, h: помоћ (основни облик) }.
window.GRAMMAR = [
  { id: 'be', lvl: 1, name: 'Глагол be', sub: 'am, is, are',
    html: `<p>Глагол <b>be</b> значи «бити» (јесам, јеси, је...).</p>
<ul><li><b>I am</b> · <b>he / she / it is</b> · <b>you / we / they are</b></li>
<li>Одрично: I <b>am not</b> · she <b>is not</b> · they <b>are not</b></li>
<li>Питање: глагол иде напред: <b>Are</b> you tired? · <b>Is</b> he at home?</li></ul>
<p>У енглеском се увек каже ко: <i>Уморан сам</i> → <i><b>I</b> am tired.</i></p>`,
    ex: [
      { q: 'I ___ from Serbia.', a: 'am', o: ['am', 'is', 'are'] },
      { q: 'She ___ a teacher.', a: 'is', o: ['am', 'is', 'are'] },
      { q: 'They ___ at home.', a: 'are', o: ['am', 'is', 'are'] },
      { q: 'We ___ not tired.', a: 'are', o: ['am', 'is', 'are'] },
      { q: '___ you hungry?', a: 'Are', o: ['Am', 'Is', 'Are'] },
      { q: 'My brother ___ tall.', a: 'is', o: ['am', 'is', 'are'] },
      { q: 'It ___ not expensive.', a: 'is', o: ['am', 'is', 'are'] },
      { q: '___ he your friend?', a: 'Is', o: ['Am', 'Is', 'Are'] }
    ] },
  { id: 'have', lvl: 1, name: 'Имати', sub: 'have, has',
    html: `<ul><li><b>I / you / we / they have</b> · <b>he / she / it has</b></li>
<li>Одрично: I <b>do not have</b> · she <b>does not have</b></li>
<li>Питање: <b>Do</b> you have...? · <b>Does</b> she have...?</li></ul>
<p>После <b>does</b> увек иде <b>have</b>, не has: <i>She does not <b>have</b> a car.</i></p>`,
    ex: [
      { q: 'I ___ a dog.', a: 'have', o: ['have', 'has', 'am'] },
      { q: 'She ___ two brothers.', a: 'has', o: ['have', 'has', 'is'] },
      { q: 'We ___ a small flat.', a: 'have', o: ['have', 'has', 'are'] },
      { q: 'He ___ not have a car.', a: 'does', o: ['do', 'does', 'is'] },
      { q: '___ you have a pen?', a: 'Do', o: ['Do', 'Does', 'Are'] },
      { q: 'My sister ___ long hair.', a: 'has', o: ['have', 'has', 'is'] },
      { q: 'They do not ___ time.', a: 'have', o: ['have', 'has', 'having'] },
      { q: '___ she have children?', a: 'Does', o: ['Do', 'Does', 'Is'] }
    ] },
  { id: 'pronouns', lvl: 1, name: 'Заменице', sub: 'my, your, his, her, me, him',
    html: `<ul><li>Чије: I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b> · we → <b>our</b> · they → <b>their</b></li>
<li>Кога, коме: <b>me</b> · <b>you</b> · <b>him</b> · <b>her</b> · <b>us</b> · <b>them</b></li></ul>
<p>Енглески нема «свој». Бира се према томе чије је: <i>Волим своју мајку</i> → <i>I love <b>my</b> mother.</i> · <i>Он воли своју мајку</i> → <i>He loves <b>his</b> mother.</i></p>`,
    ex: [
      { q: 'This is ___ book. (моја)', a: 'my', o: ['my', 'me', 'I'] },
      { q: 'What is ___ name? (твоје)', a: 'your', o: ['you', 'your', 'yours'] },
      { q: 'He loves ___ wife. (своју)', a: 'his', o: ['his', 'her', 'him'] },
      { q: 'She is with ___ mother. (својом)', a: 'her', o: ['his', 'her', 'she'] },
      { q: '___ house is small. (наша)', a: 'Our', o: ['Our', 'We', 'Us'] },
      { q: 'Can you help ___? (мени)', a: 'me', o: ['me', 'my', 'I'] },
      { q: 'I know ___. (њега)', a: 'him', o: ['him', 'his', 'he'] },
      { q: '___ children are at school. (њихова)', a: 'Their', o: ['Their', 'They', 'Them'] }
    ] },
  { id: 'pres-simple', lvl: 1, name: 'Present Simple', sub: 'навике и чињенице',
    html: `<p>Користи се за оно што се <b>редовно</b> дешава и за чињенице.</p>
<ul><li><b>I / you / we / they</b> work</li><li><b>he / she / it</b> work<b>s</b> (додаје се <b>-s</b>)</li>
<li>Одрично: I <b>do not</b> work · she <b>does not</b> work</li><li>Питање: <b>Do</b> you work? · <b>Does</b> she work?</li></ul>
<p>После <b>does</b> глагол је без -s: <i>She does not work<s>s</s>.</i><br>Честе речи: always, usually, often, sometimes, never, every day.</p>`,
    ex: [
      { q: 'She ___ to work by bus every day.', a: 'goes', o: ['go', 'goes', 'is going'], h: 'go' },
      { q: 'I ___ coffee in the morning.', a: 'drink', o: ['drink', 'drinks', 'drinking'], h: 'drink' },
      { q: 'My brother ___ in Novi Sad.', a: 'lives', o: ['live', 'lives', 'living'], h: 'live' },
      { q: 'They ___ football on Saturdays.', a: 'play', o: ['plays', 'play', 'playing'], h: 'play' },
      { q: 'He ___ not like fish.', a: 'does', o: ['do', 'does', 'is'] },
      { q: '___ you speak English?', a: 'Do', o: ['Do', 'Does', 'Are'] },
      { q: 'The shop ___ at nine.', a: 'opens', o: ['open', 'opens', 'opening'], h: 'open' },
      { q: 'We ___ not work on Sundays.', a: 'do', o: ['do', 'does', 'are'] }
    ] },
  { id: 'pres-cont', lvl: 2, name: 'Present Continuous', sub: 'оно што се дешава сада',
    html: `<p>Користи се за радњу која траје <b>управо сада</b> или у овом периоду.</p>
<ul><li><b>am / is / are</b> + глагол са <b>-ing</b></li><li>I <b>am</b> reading · she <b>is</b> reading · they <b>are</b> reading</li>
<li>Одрично: She <b>is not</b> reading.</li><li>Питање: <b>Is</b> she reading?</li></ul>
<p>Честе речи: now, right now, at the moment, today.<br>Упореди: <i>I work in a bank</i> (иначе) · <i>I am working now</i> (у овом тренутку).</p>`,
    ex: [
      { q: 'I ___ dinner right now.', a: 'am cooking', o: ['cook', 'am cooking', 'cooking'], h: 'cook' },
      { q: 'She ___ a book at the moment.', a: 'is reading', o: ['reads', 'is reading', 'are reading'], h: 'read' },
      { q: 'They ___ TV now.', a: 'are watching', o: ['watch', 'is watching', 'are watching'], h: 'watch' },
      { q: 'Look! It ___.', a: 'is raining', o: ['rains', 'is raining', 'rain'], h: 'rain' },
      { q: 'What ___ you doing?', a: 'are', o: ['do', 'are', 'is'] },
      { q: 'He ___ not working today.', a: 'is', o: ['is', 'does', 'are'] },
      { q: 'We ___ for the bus.', a: 'are waiting', o: ['wait', 'are waiting', 'is waiting'], h: 'wait' },
      { q: 'I usually walk, but today I ___ the bus.', a: 'am taking', o: ['take', 'am taking', 'takes'], h: 'take' }
    ] },
  { id: 'past-simple', lvl: 2, name: 'Past Simple', sub: 'завршена радња у прошлости',
    html: `<p>Користи се за радњу која се <b>завршила</b> у прошлости (јуче, прошле године, пре два дана).</p>
<ul><li>Правилни глаголи: + <b>-ed</b> (work → work<b>ed</b>)</li>
<li>Неправилни се уче напамет: go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, buy → <b>bought</b>, eat → <b>ate</b>, make → <b>made</b></li>
<li>Одрично: I <b>did not</b> go.</li><li>Питање: <b>Did</b> you go?</li><li>Глагол be: <b>was</b> (I, he, she, it) · <b>were</b> (you, we, they)</li></ul>
<p>После <b>did</b> глагол је у основном облику: <i>Did you <b>see</b> him?</i></p>`,
    ex: [
      { q: 'I ___ to the cinema yesterday.', a: 'went', o: ['go', 'went', 'gone'], h: 'go' },
      { q: 'She ___ a new car last year.', a: 'bought', o: ['buyed', 'bought', 'buys'], h: 'buy' },
      { q: 'We ___ not see him.', a: 'did', o: ['did', 'do', 'was'] },
      { q: '___ you call her?', a: 'Did', o: ['Did', 'Do', 'Were'] },
      { q: 'He ___ at home last night.', a: 'was', o: ['was', 'were', 'did'], h: 'be' },
      { q: 'They ___ football on Sunday.', a: 'played', o: ['play', 'played', 'plaied'], h: 'play' },
      { q: 'I ___ breakfast at eight.', a: 'had', o: ['have', 'had', 'haved'], h: 'have' },
      { q: 'Where ___ you yesterday?', a: 'were', o: ['was', 'were', 'did'], h: 'be' }
    ] },
  { id: 'pres-perfect', lvl: 3, name: 'Present Perfect', sub: 'прошлост повезана са садашњошћу',
    html: `<p>Користи се када <b>није важно када</b> се нешто десило, већ резултат или искуство, и за оно што <b>још траје</b>.</p>
<ul><li><b>have / has</b> + трећи облик глагола (worked, gone, seen, been)</li>
<li>I <b>have seen</b> that film. (искуство)</li><li>She <b>has lost</b> her key. (резултат: сада нема кључ)</li>
<li>I <b>have lived</b> here <b>for</b> five years / <b>since</b> 2020. (још траје)</li></ul>
<p>Ако се каже <b>када</b> (yesterday, last year, in 2019), користи се Past Simple: <i>I <b>saw</b> it yesterday.</i><br>
Честе речи: ever, never, already, yet, just, for, since.</p>`,
    ex: [
      { q: 'I ___ never been to London.', a: 'have', o: ['have', 'has', 'did'] },
      { q: 'She ___ already finished.', a: 'has', o: ['have', 'has', 'is'] },
      { q: 'Have you ever ___ sushi?', a: 'eaten', o: ['ate', 'eaten', 'eat'], h: 'eat' },
      { q: 'We have lived here ___ 2015.', a: 'since', o: ['for', 'since', 'from'] },
      { q: 'I have known him ___ ten years.', a: 'for', o: ['for', 'since', 'during'] },
      { q: 'I ___ him yesterday.', a: 'saw', o: ['have seen', 'saw', 'seen'], h: 'see' },
      { q: 'He has just ___ home.', a: 'gone', o: ['went', 'gone', 'go'], h: 'go' },
      { q: 'They have not arrived ___.', a: 'yet', o: ['yet', 'already', 'just'] }
    ] },
  { id: 'future', lvl: 3, name: 'Будућност', sub: 'will и going to',
    html: `<ul><li><b>will</b> + глагол: одлука у тренутку говора, обећање, предвиђање.<br><i>I <b>will help</b> you. · I think it <b>will rain</b>.</i></li>
<li><b>am / is / are going to</b> + глагол: план који већ постоји.<br><i>I <b>am going to visit</b> my parents on Sunday.</i></li>
<li>Одрично: <b>will not</b> (won't) · <b>is not going to</b></li></ul>
<p>После <b>will</b> нема <b>to</b>: <i>I will <s>to</s> call you.</i></p>`,
    ex: [
      { q: 'Wait, I ___ help you.', a: 'will', o: ['will', 'am going', 'going to'] },
      { q: 'We are ___ to buy a new flat next year.', a: 'going', o: ['will', 'going', 'go'] },
      { q: 'I think it ___ rain tomorrow.', a: 'will', o: ['will', 'is', 'going'] },
      { q: 'She ___ going to study medicine.', a: 'is', o: ['is', 'will', 'are'] },
      { q: 'I will ___ you tonight.', a: 'call', o: ['call', 'to call', 'calling'], h: 'call' },
      { q: 'They ___ not come to the party.', a: 'will', o: ['will', 'are', 'going'] },
      { q: '___ you going to tell him?', a: 'Are', o: ['Are', 'Will', 'Do'] },
      { q: 'Do not worry, I ___ not be late.', a: 'will', o: ['will', 'am', 'do'] }
    ] },
  { id: 'articles', lvl: 2, name: 'Чланови', sub: 'a, an, the',
    html: `<p>Српски нема чланове, па се овде најчешће греши.</p>
<ul><li><b>a / an</b>: једна ствар, први пут се помиње, било која. <b>an</b> је испред самогласника (an apple, an hour).</li>
<li><b>the</b>: тачно одређена ствар, зна се која (већ поменута, једина те врсте).<br><i>I saw <b>a</b> dog. <b>The</b> dog was big. · <b>the</b> sun</i></li>
<li><b>без члана</b>: уопштено у множини и небројиво (<i>I like dogs. · Water is important.</i>), имена, већина држава, оброци (<i>have breakfast</i>).</li></ul>
<p>Занимање увек иде са a/an: <i>She is <b>a</b> doctor.</i><br>У вежби «—» значи да нема члана.</p>`,
    ex: [
      { q: 'She is ___ teacher.', a: 'a', o: ['a', 'an', 'the'] },
      { q: 'I ate ___ apple.', a: 'an', o: ['a', 'an', 'the'] },
      { q: '___ sun is very hot today.', a: 'The', o: ['A', 'An', 'The'] },
      { q: 'I have a cat. ___ cat is black.', a: 'The', o: ['A', 'An', 'The'] },
      { q: 'Can you close ___ door, please?', a: 'the', o: ['a', 'an', 'the'] },
      { q: 'We waited for ___ hour.', a: 'an', o: ['a', 'an', 'the'] },
      { q: 'He works as ___ engineer.', a: 'an', o: ['a', 'an', 'the'] },
      { q: 'I need ___ new phone.', a: 'a', o: ['a', 'an', 'the'] }
    ] },
  { id: 'prep-time', lvl: 2, name: 'Предлози за време', sub: 'in, on, at',
    html: `<ul><li><b>at</b>: тачно време и тренутак: <i>at 5 o'clock, at noon, at night, at the weekend</i></li>
<li><b>on</b>: дани и датуми: <i>on Monday, on 5 May, on my birthday</i></li>
<li><b>in</b>: месеци, годишња доба, године, делови дана: <i>in July, in summer, in 2020, in the morning</i></li></ul>
<p>Без предлога испред: <b>last, next, this, every</b> (<i>I saw him last week.</i>)</p>`,
    ex: [
      { q: 'The meeting is ___ Monday.', a: 'on', o: ['in', 'on', 'at'] },
      { q: 'I get up ___ seven o\'clock.', a: 'at', o: ['in', 'on', 'at'] },
      { q: 'We go to the seaside ___ summer.', a: 'in', o: ['in', 'on', 'at'] },
      { q: 'She was born ___ 1990.', a: 'in', o: ['in', 'on', 'at'] },
      { q: 'I do not work ___ night.', a: 'at', o: ['in', 'on', 'at'] },
      { q: 'My birthday is ___ 5 May.', a: 'on', o: ['in', 'on', 'at'] },
      { q: 'I drink coffee ___ the morning.', a: 'in', o: ['in', 'on', 'at'] },
      { q: 'The film starts ___ noon.', a: 'at', o: ['in', 'on', 'at'] }
    ] },
  { id: 'questions', lvl: 2, name: 'Питања', sub: 'ред речи у питању',
    html: `<p>У питању помоћни глагол иде <b>испред</b> субјекта.</p>
<ul><li>Упитна реч + помоћни глагол + субјекат + глагол<br><i>Where <b>do you</b> live? · What <b>did she</b> say? · When <b>will they</b> come?</i></li>
<li>Са be и can само се замене места: <i><b>Is he</b> at home? · <b>Can you</b> swim?</i></li>
<li>Упитне речи: what, where, when, why, who, how, how much, how many, how long</li></ul>
<p>Честа грешка: <i><s>Where you live?</s></i> → <i>Where <b>do</b> you live?</i></p>`,
    ex: [
      { q: 'Where ___ you live?', a: 'do', o: ['do', 'are', 'does'] },
      { q: 'What ___ she say yesterday?', a: 'did', o: ['did', 'does', 'was'] },
      { q: '___ he at home now?', a: 'Is', o: ['Is', 'Does', 'Do'] },
      { q: 'How ___ does it cost?', a: 'much', o: ['much', 'many', 'long'] },
      { q: 'How ___ brothers do you have?', a: 'many', o: ['much', 'many', 'long'] },
      { q: 'What time ___ the train leave?', a: 'does', o: ['do', 'does', 'is'] },
      { q: '___ you help me, please?', a: 'Can', o: ['Can', 'Do', 'Are'] },
      { q: 'Why ___ they late yesterday?', a: 'were', o: ['were', 'did', 'was'] }
    ] },
  { id: 'modals', lvl: 3, name: 'Модални глаголи', sub: 'can, must, should, have to',
    html: `<ul><li><b>can</b>: умем, могу · <b>could</b>: могао сам; учтива молба</li>
<li><b>must / have to</b>: морам · <b>do not have to</b>: не морам (није обавезно)</li>
<li><b>must not</b>: не смем (забрањено)</li><li><b>should</b>: требало би (савет)</li></ul>
<p>После модалног глагола иде основни облик <b>без to</b> и без -s: <i>She can swim. · You should go.</i><br>
Изузетак је <b>have to</b>: <i>She <b>has to</b> go.</i></p>`,
    ex: [
      { q: 'She can ___ very well.', a: 'swim', o: ['swim', 'swims', 'to swim'], h: 'swim' },
      { q: 'You ___ see a doctor. (савет)', a: 'should', o: ['should', 'can', 'have'] },
      { q: 'You ___ not smoke here. (забрањено)', a: 'must', o: ['must', 'should', 'have'] },
      { q: 'I ___ to get up early tomorrow.', a: 'have', o: ['must', 'have', 'should'] },
      { q: 'He ___ to work on Saturdays.', a: 'has', o: ['have', 'has', 'must'] },
      { q: '___ you open the window, please?', a: 'Could', o: ['Could', 'Must', 'Should'] },
      { q: 'You do not ___ to come if you are busy.', a: 'have', o: ['have', 'must', 'should'] },
      { q: 'I ___ not find my keys yesterday.', a: 'could', o: ['could', 'can', 'should'] }
    ] },
  { id: 'compare', lvl: 3, name: 'Поређење придева', sub: 'bigger, more expensive, the best',
    html: `<ul><li>Кратки придеви: + <b>-er</b>, <b>the</b> + <b>-est</b>: <i>small → smaller → the smallest</i></li>
<li>Дуги придеви: <b>more</b>, <b>the most</b>: <i>expensive → more expensive → the most expensive</i></li>
<li>На -y: <i>happy → happ<b>ier</b> → the happ<b>iest</b></i></li>
<li>Неправилни: <i>good → better → the best · bad → worse → the worst</i></li></ul>
<p>«него» је <b>than</b>: <i>He is taller <b>than</b> me.</i><br>«исто као»: <b>as ... as</b>: <i>She is as tall as me.</i></p>`,
    ex: [
      { q: 'My car is ___ than yours.', a: 'faster', o: ['fast', 'faster', 'more fast'], h: 'fast' },
      { q: 'This is the ___ film I have ever seen.', a: 'best', o: ['good', 'better', 'best'], h: 'good' },
      { q: 'This hotel is ___ expensive than that one.', a: 'more', o: ['more', 'most', 'much'] },
      { q: 'He is taller ___ his father.', a: 'than', o: ['than', 'then', 'as'] },
      { q: 'Today is ___ than yesterday.', a: 'colder', o: ['cold', 'colder', 'more cold'], h: 'cold' },
      { q: 'It was the ___ day of my life.', a: 'worst', o: ['bad', 'worse', 'worst'], h: 'bad' },
      { q: 'She is as tall ___ her sister.', a: 'as', o: ['as', 'than', 'like'] },
      { q: 'English is ___ than German.', a: 'easier', o: ['easy', 'easier', 'more easy'], h: 'easy' }
    ] }
];
