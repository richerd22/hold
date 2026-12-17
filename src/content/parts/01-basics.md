## What hold music is for

**The short version:** Hold music exists to tell a caller the line is still open and someone is still coming. Silence makes people think they have been cut off, so businesses fill the gap with a tone, music, recorded messages or a mix of the last two, usually picked by whoever set up the phone system or by a company hired to supply it.

### Why do businesses play music on hold at all?

The first job of hold music - music on hold, in phone-system manuals - is proof of life. A caller who hears silence assumes the line is dead and hangs up, which is why phone companies add a faint "comfort tone" to quiet lines.[^his-npr19] Alfred Levy's 1962 patent application put the purpose in plain terms: to "pacify" callers and "while away the idle time," and to assure them they had not been disconnected or forgotten.[^his-smith] Music, as Global News summed up Levy's view, "occupied the callers and let them know that they were still connected."[^his-global]

Branding, sales pitches, opening hours and the reminder that your call is important all came later, stacked on top of that first job. The trade body born as the On-Hold Messaging Association says it was created "to advance the awareness of audio messaging as a viable marketing tool." It now goes by the Experience Marketing Association.[^his-ema][^his-npr19]

### What did callers hear before hold music?

Mostly nothing. When direct connections replaced the switchboard, businesses used "silent hold," which was dull, and callers could not tell whether the connection still existed.[^his-npr14] The older method was usually a beep every 30 seconds or so.[^his-global]

The beep never fully went away. In Cisco's small-office call manager, version 3.3 and earlier, internal callers on hold got a periodic repeating tone instead of music, and a caller whose music group does not exist "will hear tone on hold."[^his-cme] If a live music feed fails, callers hear silence.[^his-cme]

### What are the options: music, messages, tones or silence?

Silence, a tone, music, a radio station, messages, music under messages, or a menu that lets the caller pick.

| What the caller hears | What it is | Where it shows up |
|---|---|---|
| Silence | The line is held with nothing played | Early "silent hold"; some Cisco setups when a live feed fails[^his-npr14][^his-cme] |
| Comfort or hold tone | A faint tone or periodic beep that proves the line is open | Phone company comfort tones; Cisco "tone on hold"[^his-npr19][^his-cme] |
| Music | Recorded or live music switched onto the held line | Levy's patent named phonograph, tape, radio or a commercial music line as sources[^his-patent] |
| Radio | A live station fed into the system | Cisco lists a radio as a possible "fixed" source; auto dealers sometimes play radio ads on hold[^his-cisco42][^his-npr19] |
| Messages | Recorded announcements about the business | Custom on-hold messages sold from 1980[^his-labj] |
| Music plus messages | Announcements laid over a music bed | Offered from the mid-1980s on[^his-slate] |
| Caller's choice | A menu of programs picked by keypad or voice | Levy's second patent, granted March 18, 1986[^his-p067] |

The mix matters most to the people who sell it. In a 2006 profile, Rick Hodges, founder of the message-on-hold company Audio Marketing Systems, cited industry studies saying music alone might keep a caller on the line at least 30 seconds, and music with messages up to four minutes.[^his-labj] The research on how waiting actually feels is in [the waiting chapter](/waiting/).

### Do people really hang up if they hear silence?

They do, though the figures in circulation are soft. Slate described the statistics on hold-message companies' websites as "hazily sourced."[^his-slate] In the same profile, Hodges cited industry studies saying 90 percent of callers who hear only silence hang up before 40 seconds.[^his-labj]

The idea underneath holds up better than any one number. A hold-messaging company president told Marketplace that studies found silence makes callers feel more time has passed.[^his-mkt] And a 1997 study in the Journal of Direct Marketing found callers to a fictitious business reported shorter waits and higher satisfaction with hold music than with silence.[^his-slate]

### How common is being put on hold?

Close to universal for anyone who calls a business, though the best-known figures come from companies with something to sell. A ResearchNow survey of 500 consumers, commissioned by the texting app TalkTo, found more than 86 percent of people are put on hold each time they call a business, and estimated the average person spends 43 days of their life on hold.[^his-nzh] Money, which also put the lifetime total at 43 days, reported an estimate from the analytics firm Marchex that Americans spend 900 million hours a year on hold.[^his-money] An earlier TalkTo study found most people said they were on hold 15 or so minutes every week.[^his-money]

A 2006 press release from VoicePaint, a message-on-hold company, cited a past CNN survey putting the average hold at 55 seconds for companies with two or more lines.[^his-webwire]

Public services run much longer. The UK's National Audit Office found callers to the Department for Work and Pensions spent more than 753 years waiting for answers in 2023/24, and the average wait to answer a call to its in-house lines was 15 minutes 23 seconds.[^his-scot] Of 22.6 million calls to those lines, 5.3 million were abandoned after callers joined a queue.[^his-scot]

### Who actually chooses the hold music?

Usually not anyone in marketing. Tim Brown, chief technology officer of the hold-audio company Easy On Hold, told Smithsonian that "contact center techs" often make the call, and that brand managers are not engaged with the telephony team.[^his-smith] In plenty of offices nobody picks it at all. Cisco's call manager installs a default music sample if no other source exists,[^his-cisco42] and the hold file shipped with its small-office software is described as "completely royalty free."[^his-cme] The president of America on Hold told Marketplace that the music beds preloaded on many new phone systems "tend to not be very good."[^his-mkt]

Many businesses hire a hold-audio company instead, which can pay the music licenses on the client's behalf.[^his-mkt] Those companies think in terms of fit. David Green, board chair of the Experience Marketing Association, said a funeral home should avoid upbeat pop, and he once advised a collection agency to add "some very low, low, low beats-per-minute piano music" under its messages.[^his-npr19] Mark Malekpour of Beatsuite, a music library that sells songs made for hold systems, said an insurance company does not want something from Queen or U2.[^his-npr19]

Sometimes the default simply wins. UberConference's hold song, "I'm On Hold," written by co-founder Alex Cornell in one night in 2012, is chosen by nine of every 10 call organizers and plays more than a million times a month, according to the CEO of its owner, Dialpad.[^his-npr19] The track people know best of all, "Opus No. 1," gets [a chapter of its own](/opus/), and the rest of the regulars are on [the tracks page](/tracks/).

### What makes a piece of music work on hold?

Simple music survives the phone line; complicated music does not. Phone lines were built for voice, so music sent down them is heavily compressed, and Malekpour said complex orchestral recordings turn fuzzy when quiet and distorted when loud.[^his-npr19] Cristina Stacy of On Hold Marketing Works put it more simply: "the thing with elevator music is that it's simple."[^his-npr19]

The technical bar is low. For hold files stored on Cisco's small-office systems, "the file format must contain 8-bit 8-kHz data," such as G.711 A-law or mu-law, the standard telephone encodings.[^his-cme] Cisco also warns that G.729a, a low-bit-rate codec (the scheme that squeezes audio for the line), "is designed for human speech," so music may not sound good through it.[^his-cisco42] Why a flute or a synth pad survives that squeeze better than a full orchestra is the business of [the phone chapter](/phone/).

Repetition is the other trap. From 2006, for nearly 15 years, the UK's Department for Work and Pensions played callers a 30-second loop of "Spring" from Vivaldi's The Four Seasons. Waits averaged about eight minutes and could reach an hour, so some callers heard it up to 120 times in a row.[^his-cfm] In February 2020 the department said it would replace the loop with a 20-minute mix of eight tracks, after feedback that the clip "caused anxiety for claimants" and had an impact on autistic callers.[^his-cfm] Other hold music that made the news is collected on [the moments page](/moments/).

### Do businesses have to pay to play music on hold?

In the US and the UK, yes, if the music is commercial. Playing recorded music to people outside a circle of family and friends counts as a public performance, so the people who made it have to be paid.[^his-mkt] In the UK, PPL PRS publishes a separate tariff for "telephone music on hold," priced per switchboard by the number of outside lines: for 2025, £236.79 plus VAT for one to five lines, rising £82.86 for each further band of 15 lines.[^his-ppl] Royalty-free and custom-made music exists largely to dodge that bill. The country-by-country details are in [the rights chapter](/rights/) and on [the licensing page](/licensing/).

### Is waiting on hold regulated anywhere?

Some countries regulate what the wait costs, not what it sounds like. In Germany, from June 1, 2013, call queues on special service numbers such as 0180 and 0900 have been allowed only if the call is charged at a fixed price or the time in the queue is free to the caller, and follow-on queues after a transfer must also be free.[^his-bnetza] The Bundesnetzagentur, the federal network regulator, created new number ranges, 0180-6 and 0180-7, to help businesses comply.[^his-bnetza]
