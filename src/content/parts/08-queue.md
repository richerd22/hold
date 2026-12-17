## Your call is important to us

**The short version:** The recorded voice in the queue is as old as the automatic call distributor, and Bell Labs engineers were patenting systems that told callers their expected wait by 1986.[^psy-pat4048452][^psy-pat4788715] Research since then says what the message says matters more than how politely it says it: queue position and honest wait estimates tend to keep people on the line, and repeated apologies do not.[^psy-munichor][^psy-allon] Spain's 2025 customer service law puts a number on it: 95 percent of calls answered, on average, in under three minutes.[^psy-x-boe]

### Where did "please hold" announcements come from?

They grew up with the automatic call distributor (ACD), the switch that lines incoming calls up and hands each one to the next free agent. When Bell Telephone Laboratories engineers Hans Oehring and Philip Joseph Rossomando filed their "Automatic call distribution system" patent on May 28, 1976, the recorded wait message was already part of the earlier systems it described: "a periodic announcement may be made to the caller requesting that the caller wait for service."[^psy-pat4048452] Their design served queued calls first in, first out, and sent any call that waited past a threshold to an answering console on another directory number.[^psy-pat4048452] It was granted on September 13, 1977.[^psy-pat4048452]

The commercial call center was already taking shape. Andrew Waite's 2001 handbook *A Practical Guide to Call Center Technology* dates the first computer-controlled ACD to 1972, introduced by Collins Radio, later Rockwell, at Continental Airlines.[^psy-x-waite]

### Who invented the estimated wait time announcement?

An early patent for it is US 4,788,715, "Announcing waiting times in queuing systems," filed by Dooyong Lee for AT&T Bell Laboratories on October 16, 1986, and granted on November 29, 1988.[^psy-pat4788715] Callers in the queue "are informed of the expected waiting time prior to connection to an attendant," as a single figure or a range, along with the number of operators on duty and the number of callers ahead.[^psy-pat4788715] The announcements are "periodically updated to reassure customers that they are, in fact, progressing in the queue," and callers could leave a telephone number instead of waiting.[^psy-pat4788715]

A second AT&T team refined the arithmetic. US 5,506,898, "Expected wait-time indication arrangement," filed July 12, 1994, and granted April 9, 1996, estimated a caller's wait from "the average rate of advance of calls through positions of the particular queue," multiplied by the caller's position.[^psy-pat5506898] Google Patents lists Avaya among its current assignees.[^psy-pat5506898]

| Patent | Title | Filed | Granted | Original assignee |
|---|---|---|---|---|
| US 4,048,452 | Automatic call distribution system | May 28, 1976 | September 13, 1977 | Bell Telephone Laboratories |
| US 4,788,715 | Announcing waiting times in queuing systems | October 16, 1986 | November 29, 1988 | AT&T Bell Laboratories |
| US 5,311,574 | Automatic customer call back for automatic call distribution systems | October 23, 1991 | May 10, 1994 | AT&T Bell Laboratories |
| US 5,506,898 | Expected wait-time indication arrangement | July 12, 1994 | April 9, 1996 | AT&T |

Sources: Google Patents.[^psy-pat4048452][^psy-pat4788715][^psy-pat5311574][^psy-pat5506898]

### Why does "your call is important to us" annoy people?

Because it carries no information, and callers can tell. In Nira Munichor and Anat Rafaeli's 2007 field study, callers who heard apologies during a 108-second hold hung up 66.7 percent of the time, about the same as the 69.4 percent who heard music; those told their position in the queue hung up 35.9 percent of the time.[^psy-munichor]

Repetition can do active harm. In a year of data from an Israeli bank's call center, hang-ups spiked at about 60 seconds, and the researchers suggested the "please wait" message, replayed about every 60 seconds, was prompting people to give up.[^psy-brown] David Maister had called it in 1985: "Unexplained Waits Are Longer than Explained Waits."[^psy-maister]

The phrase became shorthand for the whole experience. The journalist Emily Yellin titled her book on the customer service industry *Your Call Is (Not That) Important To Us*.[^psy-yellin] She estimated Americans make about 43 billion customer service calls a year, about 143 per person, and put the cost of a call at about $7.50 with a US-based agent against about 32 cents for an automated system.[^psy-yellin] NPR's 2009 write-up of the book promised the usual soundtrack: "bad saxophone music."[^psy-npr09] The phrase's afterlife is in [the culture chapter](/culture/).

### Do estimated wait times and queue position messages actually help?

Mostly, with a few traps. The Munichor and Rafaeli results are the cleanest: queue position roughly halved hang-ups against music in the field, and in the simulated version it cut them to 15.4 percent against 53.3 percent for music.[^psy-munichor] They put it down to a sense of progress rather than a shorter-feeling wait.[^psy-munichor]

The kind of information should match the wait. A 1996 *Journal of Marketing* experiment found that for short waits neither kind of message mattered, for intermediate waits the expected duration helped more, and for long waits queue information helped more.[^psy-jm96]

Giving people the number has a cost. A field experiment on a commercial phone service found that announcing the expected wait reduced how much callers overestimated it, but also made the wait they perceived weigh more heavily on their opinion of the service.[^psy-antonides] A study at one call center found information about the wait narrowed the gap between perceived and actual hold time, a gap that went with lower satisfaction.[^psy-mukherjee]

The announcement also changes behavior. Qiuping Yu, Gad Allon and Achal Bassamboo found in 2017 that announcements shift both what callers believe about the queue and how costly waiting feels to them, that the per-minute cost of waiting fell as the announced wait rose, and that announcements may not need fine-grained numbers to work.[^psy-yu17] In a 2021 field experiment at two call centers of an Israeli bank, they found accurate announcements can move the reference point callers judge their wait against, and their simulations suggested announcements improve call center performance.[^psy-yu21]

### Is a vague message like "we will be right with you" ever honest?

It can be, if it is consistent. Gad Allon, Achal Bassamboo and Itai Gurvich modeled delay announcements as "cheap talk": cheap for the firm, not binding, and impossible for the caller to check.[^psy-allon] In their 2011 *Operations Research* paper, the useful equilibrium was often just two messages. Below a congestion threshold the firm says the line is quiet; above it, the firm says it is busy and nudges callers to try later.[^psy-allon] The two-signal pattern matches delay notifications many firms already use, and their advice was short: "Firms should use consistent language and tell the truth."[^psy-allon]

Richard Larson made the business case earlier. His 1987 paper in *Operations Research* argued that the queue environment and the information given about likely delays shape customers' attitudes and can affect a firm's market share.[^psy-larson]

### When did callbacks and virtual queuing start?

The idea was in the patent record by the early 1990s. A callback takes the caller's number and rings them back instead of keeping them on the line. AT&T Bell Laboratories' US 5,311,574, filed by Konstantin Livanos on October 23, 1991, and granted May 10, 1994, records the caller's number when the estimated wait is over a threshold, disconnects, and calls back when an agent is free, retrying once if nobody answers.[^psy-pat5311574] The 1986 wait-time patent had already mentioned letting callers leave a number.[^psy-pat4788715]

Virtual Hold Technology of Akron, Ohio, says it developed its "Hang up and we'll call you back when it's your turn" approach in 1995, patented the idea and coined the term "virtual queuing" - holding a caller's place in line without keeping them on the phone.[^psy-vht20] It renamed itself VHT in 2018.[^psy-vht18]

Callbacks are now routine in public services. The US National Taxpayer Advocate reported the IRS offered a callback option 2.6 million times in the 2025 filing season.[^psy-nta] Services Australia books callers into "virtual waiting rooms": in October 2023 alone, over 9,400,000 customers were booked in, and the longest wait was almost three hours.[^psy-anao]

### Is there a law limiting how long you can be kept on hold?

In Spain, yes. Ley 10/2025 of December 26, 2025, published in the *Boletín Oficial del Estado* on December 27 and in force the next day, requires that 95 percent of calls received be answered, on average, in under three minutes.[^psy-x-boe][^psy-madrid] It covers basic services of general interest - water, gas, electricity, transport, financial services, electronic communications and postal services - plus other companies above set size thresholds, gives companies 12 months from entry into force to adapt, and requires that a person, not only a machine, attend the customer on request.[^psy-x-boe][^psy-madrid] When the lower house approved it on November 13, 2025, the government also highlighted complaint deadlines cut to 15 days from 30.[^psy-moncloa]

The UK regulates the price of the wait, not its length. Under the Consumer Contracts Regulations 2013, a consumer calling a trader's helpline about a contract already made "must not be bound to pay more than the basic rate."[^psy-reg41] The rule mirrors Article 21 of the EU's 2011 Consumer Rights Directive, under which a consumer calling a trader about a contract "is not bound to pay more than the basic rate."[^psy-x-crd] It matters because, in a Dutch experiment where the line cost about a guilder a minute, the charge made the perceived wait count against the service even more.[^psy-antonides]

### How long do government phone lines keep people waiting?

Long enough that auditors keep publishing the numbers, and the standards and results rarely line up. The IRS row uses its own "level of service": roughly, the share of calls to its Accounts Management lines that are routed to an assistor and get help.

| Agency | Period | Standard | Result |
|---|---|---|---|
| Canada Revenue Agency | 2024-25 | 65% of calls answered within 15 minutes | 18% of callers reached an agent within 15 minutes; average wait about 31 minutes |
| HM Revenue and Customs (UK) | 2023-24, first 11 months | Not given; HMRC did not expect to meet its 2024-25 telephone target | Average wait nearly 23 minutes, up from five minutes in 2018-19 |
| Services Australia | 2022-23 | 70% of customers served within 15 minutes | Partially achieved; 55.2 million calls handled |
| IRS (US) | 2025 filing season | 85% level of service | 83% level of service by IRS measure as of May 3, 2025; 39% level of access by the inspector general's measure |

Sources: Office of the Auditor General of Canada, National Audit Office, Australian National Audit Office, Treasury Inspector General for Tax Administration.[^psy-oag][^psy-nao][^psy-anao][^psy-tigta]

The UK figure that [made headlines](/moments/) was cumulative: callers spent 798 years on hold to HMRC in 2022-23, more than double the 2019-20 total.[^psy-nao] In Canada, the CRA received more than 32 million calls in 2024-25 and just over 10 million reached an agent; in June 2025 only 5 percent of callers met the 15-minute standard.[^psy-oag] The auditor also noted the CRA did not give callers real-time updates on their place in the queue.[^psy-oag]

### Why do official hold-time figures disagree?

Because each agency picks what to count. The CRA's standard used to be 80 percent of calls answered within two minutes; from 2019-20 it was loosened to 65 percent within 15 minutes.[^psy-oag] The IRS "level of service" counts only calls to its Accounts Management lines that are routed to an assistor, while the inspector general's "level of access" divides every call that eventually got help, including automated help, by every dialed attempt during open hours.[^psy-tigta] By the second measure, 2025 fell to 39 percent from 47 percent the year before.[^psy-tigta] For the 2025 filing season, the inspector general's September 29, 2025, report gave an 83 percent level of service as of May 3, while the National Taxpayer Advocate's June 2025 report to Congress gave 87 percent and a three-minute average wait on the Accounts Management lines.[^psy-tigta][^psy-nta][^psy-x-ntapr]

Services Australia's own October 2023 counts go past the queue: over 9 million customers received congestion messaging, and over 4 million calls were ended by the caller.[^psy-anao]
