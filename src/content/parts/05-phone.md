## How hold music reaches your ear

**The short version:** A classic phone call carries roughly 300 to 3,400 Hz, a slice of sound cut to fit the human voice, and the codecs that squeeze calls onto networks were built to model speech, not saxophone solos. On the way to you, hold music passes through a phone system's music-on-hold server, often several codecs in a row, and noise suppression that can mistake a string section for hiss. What survives is mostly midrange, steady and simple, which is why so much hold music sounds the way it does.

### What frequencies can a phone line carry?

A traditional "narrowband" call is built for roughly 300 to 3,400 Hz - hertz being vibrations per second, so low numbers are bass and high numbers are treble. The GSMA, the mobile industry's standards body, puts it flatly: "plain old telephony narrow band services are optimized for a frequency range of 300 Hz to 3400 Hz."[^tel-gsma] Dialpad's help pages give the same range for the public phone network and set it against 20 to 20,000 Hz for CD-quality audio.[^tel-dialpad] Easy On Hold, a hold-music supplier, gives a slightly narrower 300 Hz to 3 kHz, next to 50 Hz to 15 kHz for FM radio and about 20 Hz to 20 kHz for human hearing.[^tel-eoh11]

The floor of that band cuts off more than bass lines. Phones pass only frequencies above 300 or 400 Hz, yet "most adults' speaking voices are lower than 300 Hz."[^telx-sciam] Voices still come through at the right pitch because their overtones survive and the brain fills in the note underneath, an effect called the missing fundamental.[^telx-sciam]

### What is HD Voice, and does it help hold music?

HD Voice is the industry's name for wideband calling, which roughly doubles the top of the range. The GSMA puts wideband speech at "a frequency range of 50 Hz to 7000 Hz," and notes that narrowband calls filter out "the important energy present above 3400 Hz."[^tel-gsma] The mobile wideband codec, AMR-WB, was specified in 3GPP Release 5, samples at 16 kHz and runs from 6.6 to 23.85 kbps.[^tel-gsma] On the desk-phone side, the ITU's G.722 standard is titled "7 kHz audio-coding within 64 kbit/s," and its versions go back to the late 1980s.[^tel-itu722]

The extra octave matters more for consonants than for music. The GSMA sells the band from 3,400 to 7,000 Hz on "better fricative differentiation" - telling an "s" from an "f."[^tel-gsma]

### Which codecs carry phone calls, and why do they matter for music?

A codec is the method that turns sound into data for the trip and back into sound at the other end, and most phone codecs were designed around one sound: talking. The baseline is G.711, the ITU standard titled "Pulse code modulation (PCM) of voice frequencies."[^tel-itu711] It does no modeling at all. It measures the waveform 8,000 times a second and stores each measurement as an 8-bit number, in two flavors, mu-law and A-law (PCMU and PCMA, in VoIP terms); the IETF's RTP profile insists "PCMA and PCMU MUST always be transmitted as 8-bit samples."[^tel-rfc3551][^tel-itu711]

G.729 is the clever one. Its full ITU title is "Coding of speech at 8 kbit/s using conjugate-structure algebraic-code-excited linear prediction (CS-ACELP)," and the first version the ITU lists dates from March 1996.[^tel-itu729] It sends 10-millisecond frames.[^tel-rfc3551] Rather than record the waveform, it describes a voice, which saves bandwidth - here meaning the data a call takes up on the network. Cisco's design guide says G.729 "is optimized for speech and it provides only marginal audio fidelity for music."[^tel-srnd] Its guide for router-based phone systems is blunter: "MOH using G.729 is of significantly lower fidelity than MOH using G.711."[^tel-cme]

Sound & Vision explained why: speech codecs "use models of the human vocal tract," so they "try to convey music as if it was speech."[^tel-sv] A flute gets rebuilt as a throat.

| Codec | What it was built for | Audio band | Bit rate |
|---|---|---|---|
| G.711 (mu-law, A-law)[^tel-itu711] | Voice, plain PCM | Narrowband | 64 kbit/s, 8-bit samples at 8 kHz |
| G.729 / G.729A[^tel-itu729] | Speech, CS-ACELP model | Narrowband | 8 kbit/s |
| G.722[^tel-itu722] | Wideband audio | "7 kHz" | 64 kbit/s |
| AMR-WB[^tel-gsma] | Wideband mobile speech | 50 to 7,000 Hz | 6.6 to 23.85 kbps |
| Opus[^tel-rfc6716] | Speech and music | 4 kHz up to 20 kHz | 6 to 510 kbit/s |

One oddity for codec collectors: G.722 actually samples at 16,000 Hz, but its RTP clock rate is 8,000 Hz, a value the IETF admits was "erroneously assigned in RFC 1890" and has kept ever since for backward compatibility.[^tel-rfc3551]

### Why does hold music sound worse than it used to?

Part of it is history and part is stacking. In a 2017 video, Tom Scott traced the problem to analog multiplexing, when phone companies trimmed the highs and lows off each call so many conversations could share one wire; speech survived, music suffered.[^tel-avclub] Digital compression arrived in the 1990s, and every network the signal crosses can compress it again.[^tel-avclub] Hold music can be squeezed once by a company's internal phone system and again by the phone company.[^tel-squid]

Engineers call this tandem coding. Sound & Vision described audio moving "in and out of tandem codecs, adding to the misery," and called the bandwidth limit "the least of your worries" next to the codecs themselves.[^tel-sv] Older hardware failed in its own way: the endless tape loops in early hold machines "stretched, warped and disintegrated," until systems moved on to floppy disks, memory cards and flash storage.[^tel-smith]

### Why do some instruments survive the line and others don't?

Instruments that sit where a voice sits do best. Tim Brown of Easy On Hold wrote that clarinet, oboe and saxophone play in a range close to the human voice, that solo keyboards, guitar and mandolin make "a less complicated soundtrack," and that music with a narrow range beats a full symphony. He quoted a telephony engineer: "the tracks that work best for us are just simple piano music."[^tel-eoh16] A 2011 report came at it from the other side: phone speakers are "programmed for the range of the human voice," so a bass line or a high register "could be swallowed whole by your telephone."[^tel-aol]

Dynamics matter as much as pitch. After compression, Mark Malekpour of the music library Beatsuite told NPR, "the quiet parts become fuzzy and the loud parts become distorted," which is why full orchestras rarely work on hold.[^tel-npr19] SouthLight Services, a phone provider, tells customers to "Avoid repetitive and dynamically variable music," because it can make the hold audio cut in and out.[^tel-southlight] Ooma warns against "heavy bass or overly complex instrumentals."[^tel-ooma]

Then comes noise suppression. Sound & Vision observed that "a lot of music content, at least to those algorithms, sounds like noise."[^tel-sv] On cell phones, Brown described software that enhances voice and diminishes or alters music, and omnidirectional handset mics built to pick up "as much sound as possible."[^tel-eoh11] (Microphones get their own guide at https://mic.cold.fyi/.) Silence gets similar treatment in VoIP. When a voice activity detector decides nobody is talking, the system can stop sending audio and let the far end generate "comfort noise" instead, a scheme the IETF standardized for codecs like G.711 and G.722 in RFC 3389.[^tel-rfc3389] Phone companies also send a barely audible comfort tone so a line doesn't sound dead.[^tel-npr19] To that machinery, a quiet bar of solo piano can look a lot like nobody there.

### How does a music-on-hold server work?

In an office phone system, the music comes from a source the system owns, usually an audio file and sometimes a live input. In Cisco's call-control design guide, .wav files are uploaded to every music-on-hold server in a cluster and converted automatically into each configured codec; a live source plugs into a USB sound card and is transcoded on the fly.[^tel-srnd] A cluster holds up to 51 unique sources, 50 files plus one live feed, and the default, source ID 1, is called SampleAudioSource.[^tel-srnd] Cisco's smaller router-based system stores the file in flash memory as G.711, an 8-bit, 8 kHz .au or .wav. The software can't change the volume, so the guide says to fix it in an audio editor before loading.[^tel-cme] A live feed there runs about two seconds behind and falls back to the flash file if it drops.[^tel-cme]

Other makers publish their own recipes. Avaya's IP Office wants a PCM WAV at 8 kHz, 16-bit, mono, up to 90 seconds, named holdmusic.wav.[^tel-avaya] Asterisk, the open-source PBX - a private branch exchange, the switch that runs a building's phones - supports G.711, G.722, G.729A (which needs a commercial license) and Opus among many others.[^tel-asterisk] SouthLight asks for a "u-law encoded .wav file (8 kHz, mono, 8-bit PCM)" and warns that converting anything else causes "some degree of quality loss."[^tel-southlight]

With no music loaded, callers get whatever the setup defaults to. On Cisco's router-based system, a phone that can't take multicast music hears a repeating tone instead, and a SIP phone with no source configured leaves the held party in silence.[^tel-cme] The built-in defaults rarely have names. Avaya's IP Office plays its "internal music on hold" until someone loads a file, and Mitel's MiVoice Office 400 keeps "a standard melody" on the server as moh.wav.[^tel-avaya][^telx-mitel]

### What is the difference between unicast and multicast hold music?

Unicast sends every held caller a private stream; multicast sends one stream that many held callers share. With unicast, 20 held devices means 20 streams. With multicast, one stream per audio source and codec serves them all, saving bandwidth and server load, but only on a network built to carry it.[^tel-srnd] Wireless IP phones and calls between clusters can't use it.[^tel-srnd]

The scale in Cisco's guide is specific. Depending on hardware, one server handled 250 or 500 music-on-hold sessions, defaulted to 250 unicast streams and 30 multicast connections, and topped out at 204 multicast streams.[^tel-srnd] Cisco recommended G.711 on a single-site LAN and G.729 across a WAN, where one G.729 stream was budgeted at 24 kbps.[^tel-srnd] The thinner the link, the more speech-shaped the music.

### How do cloud phone systems handle hold music?

Cloud systems ship a default track and let admins upload or stream their own. Microsoft Teams plays Microsoft's default music, which "is free of any royalties payable by your organization"; custom files go in through a PowerShell cmdlet, and a streaming source from a partner such as Easy On Hold takes precedence over an uploaded file.[^tel-teams] For anything uploaded, Teams puts the rights on the customer, down to "unions, guilds, rights societies."[^tel-teams]

Twilio, the developer platform, plays "a selection of nice Creative Commons classical music" to callers in a queue unless told otherwise.[^tel-twilio] Its queue hands the hold script live numbers such as QueuePosition and AvgQueueTime, and fetches the script again whenever it runs out, so the loop never ends.[^tel-twilio] In 2014 Twilio's blog showed Feed.fm streaming licensed popular music to a hold line, open to US callers only because of licensing.[^tel-feedfm] Dialpad accepts an MP3 of up to 10MB, does no processing of its own, and advises a recording that "hasn't been overly compressed."[^tel-dialpad] Who has to pay for what is its own story, told in [the rights chapter](/rights/).

### How loud should hold music be?

The clearest published numbers come from Vertical: after callers on its Wave system complained the default files were "too soft," the company normalized them to -6 dBFS (decibels below the loudest a digital file can go), then offered a quieter set at -12 dBFS when some customers found that too loud.[^tel-vertical] Dialpad suggests turning the file down if it sounds bad on the line, and Ooma says to check that it is "not too loud, tinny, or distorted."[^tel-dialpad][^tel-ooma] Jenny Crosby of Music On Hold Australia told The Guardian a good hold song has a decent beat and consistent volume.[^tel-guardian]

### Will hold music ever sound good?

It can, once the whole chain is wideband or better. The Opus codec, standardized by the IETF in September 2012 and unrelated to the Cisco track of nearly the same name, runs from narrowband speech at 6 kbit/s to "very high quality stereo music at 510 kbit/s," with a fullband mode reaching 20 kHz.[^tel-rfc6716] Its designers note that speech-modeling tricks fail for "music and higher speech frequencies," which is why Opus switches methods.[^tel-rfc6716] The catch is every hop between the business and the caller. One narrowband trunk or one G.729 leg, and the music is back in the 300 to 3,400 Hz box.
