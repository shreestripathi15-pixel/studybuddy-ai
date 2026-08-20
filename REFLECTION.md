# Reflection

_Fill this in after you've deployed and tested the app yourself — this is meant
to be your honest, personal take, not a generic write-up._

**What was hardest? Why?**
The hardest part wasn't writing the app itself — it was the environment setup and Git workflow. I ran into a 'next' is not recognized error because npm install hadn't fully completed, and later my git push failed with src refspec main does not match any because I had run git add . but forgot to actually commit before pushing. These small missteps taught me that deployment issues are usually about process, not code.

**What would you do differently next time?**
I'd read each terminal error message more carefully before moving to the next command, instead of assuming something was broken. I'd also run npm test earlier in the process instead of leaving it for the end, since it caught a real bug in my validation logic (the "too long" test was accidentally checking word count instead of character count).

**One thing you learned that surprised you**

I was surprised how much a single failing unit test revealed about my own code — the test wasn't just checking a feature, it exposed a logic flaw in how validateNotes prioritized word-count vs character-length checks. It made me realize tests aren't just a checkbox for the assignment; they actually catch real mistakes before users do.