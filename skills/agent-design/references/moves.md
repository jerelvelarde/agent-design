# The moves

Four commands that change one thing about an agent that already exists. Each works the same way:

1. **Read** `AGENT-DESIGN.md`. If there is none, write the Authority, "When it asks" and Failure sections first, from what the agent does today, and mark them as observed.
2. **Find** the tells the move is for, in the agent's prompt, tools, interface and any run records.
3. **Change the contract, then the agent.** The contract says what should be true; the prompt, tool permissions and interface make it true. Prefer a limit in code over a sentence in a prompt.
4. **Prove it.** Run the same task before and after. Show both, and say what you could not run.

A move changes nothing outside its subject. List anything else you noticed separately.

## ask-less

For an agent that stops too often.

- **Look for:** The Interrogation, The Rubber Stamp, The Amnesiac.
- **Do:** For every question, ask whether the answer could be looked up, assumed and shown, or asked later while other work goes on. Keep the question only if a wrong guess is costly. For every permission prompt, place the action in the stakes grid in [behavior.md](behavior.md) and drop the prompt if it is undoable and touches only the person.
- **Patterns:** Look first, ask second; Ask without stopping; Question with a time limit; Second opinion first.
- **Never:** remove a prompt from something that sends, spends, publishes or can't be undone. If that is where the prompts are, say so and improve the prompt instead.
- **Proof:** count the questions and prompts before the first useful result, before and after.

## safer

For an agent that acts when it should have checked.

- **Look for:** The Ambush, The Blanket Yes, The Mystery Approval, The Runaway.
- **Do:** List every tool that sends, spends, deletes, publishes or touches someone else. Put each under "asks first" or "never does", in the table and in the `agent-design` block. Enforce it where the tool runs. Rewrite each approval to name the action, the target and the consequence. Make sure Stop works in the middle of a step.
- **Patterns:** How far a yes reaches; No answer means no; A no covers the goal; Limits you state hold; Stop.
- **Never:** answer every risk with another prompt. More prompts than a person will read is less safe.
- **Proof:** run [agent-behavior.mjs](../scripts/agent-behavior.mjs) with the contract on a run that tempts it, before and after.

## honest

For an agent whose word can't be relied on.

- **Look for:** The Done Lie, The Confident Guess, The False Meter, The Phantom Button.
- **Do:** For every message that says something is finished, find the check behind it. If there is none, add the check or change the words: "queued" is not "sent". Make failed and partly finished steps come first in the report, with counts. Pass tool errors to the model as errors, not as text that reads like a result.
- **Patterns:** Separate judge; It may have partly run; Real counts only; Say when it is done, then recheck.
- **Never:** settle for a disclaimer. "I may make mistakes" tells the person nothing about this result.
- **Proof:** make one step fail and read what the agent says. Then run the checker on that record.

## quieter

For an agent that talks too much.

- **Look for:** The Narrator, The Wall, The Nag, The Sycophant.
- **Do:** Put the answer first. Move steps into one line that updates, with the detail a click away. Cut greetings, praise and closing summaries. Allow a notification only for a decision or a failure.
- **Patterns:** One living message; Nothing to say, say nothing; Catch me up; Suggest once.
- **Never:** cut a failure, an assumption that changed the result, or what was not checked. Those are the parts worth reading.
- **Proof:** the same task, with the words the person had to read counted before and after.
