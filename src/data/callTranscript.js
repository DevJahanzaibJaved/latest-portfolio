// Transcript of the sample call in /public/audio/agent-call.mp3
//   t   = start time in seconds (drives the highlighted line and click-to-jump)
//   who = 'agent' | 'user'
//
// NOTE: the "t" values are estimated from the audio (speech onsets + word counts), so a
// line can be a few seconds early or late. Replace them with exact timestamps from your
// voice platform (Retell / Vapi call log) or a Whisper run to make the sync exact.
export const callTranscript = [
  { t: 1.2, who: 'agent', text: "Hi, this is Hardie, your scheduling assistant, how may I help you today?" },
  { t: 6.8, who: 'user', text: "What services do you offer right now?" },
  { t: 10.5, who: 'agent', text: "Let me pull up what we offer. We’ve got three main services available right now: Dermo Fillers — thirty minutes, one hundred dollars; General Check Up — thirty minutes, forty dollars; and Peptide Therapy — sixty minutes, one hundred twenty to one hundred fifty dollars. Which of these would you like to book, or do you want to hear a bit more about any of them?" },
  { t: 36.9, who: 'user', text: "I’m interested in general checkup. Can you please tell me its available slots for coming Friday?" },
  { t: 42.8, who: 'agent', text: "Let me check the available slots for that. For this Friday’s General Check Up, we have openings at nine AM, nine fifteen AM, nine thirty AM, twelve PM, and twelve fifteen PM. Which of these times should we book—or would you like to hear other options?" },
  { t: 63.2, who: 'user', text: "9 AM is good for me. Can you please proceed with that time?" },
  { t: 68.0, who: 'agent', text: "One moment—I’m checking your details with… One moment—I’ll save your contact… Okay, I’ve got your details saved. Your service is a General Check Up this Friday at nine AM, and your name is Ben Test. Should I go ahead and book that for you—yes or no?" },
  { t: 93.9, who: 'user', text: "Yes." },
  { t: 98.5, who: 'agent', text: "Perfect—I will book that for you now. All right, your General Check Up is confirmed for Friday, November twentieth at nine AM. How can I help you next?" },
  { t: 108.9, who: 'user', text: "Okay, now tell me the appointments that I have." },
  { t: 112.5, who: 'agent', text: "One moment while I look up… All right, I’ve checked your appointments. You have two bookings: one on Wednesday, November eighteenth at nine AM, and another on Friday, November twentieth at nine AM for a General Check Up. Do you want to reschedule or cancel either of these, or just keep them as they are?" },
  { t: 131.5, who: 'user', text: "I want to reschedule the booking that I have on Friday. Let’s move it to the Monday." },
  { t: 142.2, who: 'agent', text: "Let me check the next available slots… Right now the next available openings I see for that General Check Up are actually on Wednesday, November eighteenth, not Monday. Times are nine thirty AM, nine forty-five AM, ten AM, ten fifteen AM, and ten thirty AM. Which of these times should we move your appointment to—or do you still want to aim specifically for Monday instead?" },
  { t: 167.7, who: 'user', text: "Yes, I want to reschedule it to the coming Monday." },
  { t: 169.2, who: 'agent', text: "Let me check the available slots… Okay, for Monday, November twenty-third, I see openings at nine AM, nine fifteen AM, nine thirty AM, twelve PM, and twelve fifteen PM." },
  { t: 182.1, who: 'user', text: "Okay, let’s proceed with the 9 AM." },
  { t: 186.6, who: 'agent', text: "One moment while I update that appointment. All right, your General Check Up has been moved to Monday, November twenty-third at nine AM. How can I help you next?" },
  { t: 197.5, who: 'user', text: "Uh, I want to know about the locations. Can you please tell me your office locations?" },
  { t: 204.2, who: 'agent', text: "All right, I can help with that. We have a few branches: one Gulberg branch on the first floor at B1 MM Alam Road, Block B1, Gulberg Three in Lahore; a DHA flagship clinic at 190 double D Block Commercial Area, next to Jamia Mosque, Phase Four DHA Lahore; and a Johar Town branch at 445 G four Block, Main Boulevard near Khokhar Chowk, Johar Town, Lahore. How can I help you today—do you also want to book an appointment at one of these locations?" },
  { t: 238.9, who: 'user', text: "Uh, do you help me for the booking of window cleaning?" },
  { t: 240.9, who: 'agent', text: "Okay, I can’t book “window cleaning” through this system—that’s not one of the services we offer here. What I can book for you are Dermo Fillers, a General Check Up, or Peptide Therapy; would you like to schedule one of those instead, or are you looking for something different?" },
  { t: 263.2, who: 'user', text: "Okay, is it possible if you can connect me with some human representative?" },
  { t: 272.0, who: 'agent', text: "All right, I wasn’t able to connect you to a human, but I’ve made a note for the team that you’d like to speak with a representative. Is there anything else I can help you with right now?" },
  { t: 285.5, who: 'user', text: "Okay, thank you. Bye." },
]
