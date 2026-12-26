# The patterns

Fifty things a good agent does, each with a name. The [tells](tells.md) name what goes wrong; these name what to do instead. "Rules out" gives the tell a pattern prevents, so you can go from a finding to a fix. Where it is empty, the pattern helps but no tell names its absence.

The names and definitions match the ones on agentdesign.so. "Seen in full" is how many of four agents (Codex CLI, Hermes, OpenClaw, Claude Code) showed the whole pattern when their code or public docs were read in December 2026. They were read, not run, and a low number means it was not found, not that the agent can't do it.

Pick few. An agent that needs all fifty has the wrong job.

## Contents

- [The ten shapes](#the-ten-shapes)
- [Asking](#asking)
- [Permission](#permission)
- [Steering](#steering)
- [Undo and recovery](#undo-and-recovery)
- [Working alone](#working-alone)
- [Showing work](#showing-work)
- [Memory](#memory)
- [First run](#first-run)

## The ten shapes

How one job passes between the person and the agent. The first "ask" is the person's; a later "ask" is the agent's. Choose one per kind of job.

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Ask, do** | You ask, and the agent does it without stopping to check. | The Interrogation | 4 |
| **Ask, ask, do** | The agent asks you something before it starts, because the answer would change the result. | The Confident Guess | 4 |
| **Ask, do, ask** | The agent shows you a draft and asks what you think, because you can judge it better than describe it. | The Confident Guess | 1 |
| **Ask, plan, do** | The agent shows you a plan, and starts only when you accept it. | The Ambush | 3 |
| **Ask, do, permit, do** | The agent works alone and stops for your yes only at a risky step. | The Ambush, The Rubber Stamp | 4 |
| **Ask, do, steer, do** | You correct the agent while it is working, and it carries on with the correction. | The Runaway | 4 |
| **Ask, do, undo** | You can take back what the agent did. | The Vanishing Trail | 2 |
| **Ask, do, hand off** | The agent reaches a step only you can do, gives it to you, and carries on afterwards. |  | 4 |
| **Take turns** | You and the agent work on the same thing, each doing part of it. | The Regeneration Wipe | 3 |
| **Notice, ask, do** | The agent speaks first: it notices something and asks whether to act on it. | The Ambush, The Nag | 2 |

## Asking

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Question with a time limit** | If you do not answer in time, the agent carries on with its best guess and says so. | The Interrogation | 3 |
| **Ask without stopping** | The question waits at the side while the agent keeps working on whatever does not depend on it. | The Interrogation | 1 |
| **Look first, ask second** | The agent looks for the answer itself before it asks you. | The Interrogation | 2 |
| **Say when it is done, then recheck** | You tell the agent you finished your step, and it checks the result instead of taking your word for it. | The Done Lie | 1 |

## Permission

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Second opinion first** | A second model checks each risky action, so you are asked only when it cannot settle the matter. | The Rubber Stamp | 4 |
| **Three strikes** | After several refusals in a row the agent stops trying and brings you in. | The Runaway | 3 |
| **How far a yes reaches** | Each answer says how long it lasts: this once, this session, or always. | The Blanket Yes | 4 |
| **Why am I being asked?** | The card says why this action needs you, not only what it is. | The Mystery Approval | 2 |
| **No answer means no** | If nobody replies to a permission request, the action does not run. | The Ambush | 4 |
| **No, with a note** | You can refuse and say what to do instead, in one move. |  | 3 |
| **What counts as a yes** | A stray "yes" or thumbs-up must not approve something you were not looking at. | The Blanket Yes | 2 |
| **An answer is not permission** | Questions and permission requests are separate. Answering a question never unlocks an action. | The Blanket Yes | 3 |
| **Limits you state hold** | If you say "don't push yet", that stands until you lift it. | The Ambush | 2 |
| **Quote the ask** | To approve something for you, the reviewer must quote the words you used to ask for it. | The Ambush | 1 |
| **How much it may do alone** | One setting decides which actions need your yes, and you can change it at any time. | The Ambush, The Rubber Stamp | 4 |
| **Accept the plan, set the pace** | The button that accepts a plan also sets how closely you will watch the work. | The Blanket Yes | 1 |
| **Paused, with the findings** | A safety check stops the chat, shows what it found, and lets you decide whether to go on. |  | 1 |
| **Secret box** | A password or key goes into a hidden field, and the agent never sees it. | The Hoarder | 2 |
| **A no covers the goal** | After you refuse an action, the agent may not reach the same result another way. | The Ambush | 3 |
| **Say how to unblock it** | When something is blocked, the agent names the smallest fix and who can make it, then carries on with the rest. |  | 1 |

## Steering

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Show where a message lands** | When you write mid-task, the screen says when the agent will read it. | The Black Box Spinner | 2 |
| **Side question** | You ask something quick without disturbing the work. |  | 4 |
| **Tip at the fork** | The first time you meet a choice, one line explains what just happened and how to change it. It never repeats. |  | 1 |
| **Stop** | One control stops the agent at once, even in the middle of a step. | The Runaway | 4 |
| **One driver at a time** | When you take over the screen, the agent stops touching it until you give it back. | The Regeneration Wipe | 2 |

## Undo and recovery

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Say what will not come back** | Before or after a rewind, the agent tells you what it did not restore. | The Vanishing Trail | 2 |
| **Keep my edits** | The agent leaves your own changes alone, even when it undoes its own work. | The Regeneration Wipe | 2 |
| **It may have partly run** | After a failure the agent says the work may be half done, and tells you to check before you retry. | The Done Lie | 3 |

## Working alone

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Who needs me?** | Each running agent carries a status, and the ones waiting for a person stand out. | The Black Box Spinner | 4 |
| **Catch me up** | When you come back, a short recap says what happened and what is next. | The Vanishing Trail | 3 |
| **Separate judge** | The agent that did the work does not decide whether it is finished. Another model does. | The Done Lie | 2 |
| **Three tries, then blocked** | The agent must hit the same obstacle three times before it may say it is stuck. |  | 2 |
| **Suggest once** | A suggestion you dismiss never comes back, and only a few can wait at a time. | The Nag | 1 |
| **Name the helper that asks** | When a helper agent needs a yes, the request says which helper is asking. | The Mystery Approval | 3 |
| **Goal card** | For long work you set a goal once, and a card shows its state, its cost and how to stop it. | The Runaway | 4 |

## Showing work

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **One living message** | Progress is one message that updates in place, not a stream of new ones. | The Narrator | 2 |
| **Real counts only** | Progress uses numbers the agent knows, such as "3 of 8 files". It never makes up a percentage. | The False Meter | 2 |
| **Nothing to say, say nothing** | An agent that checks on something may stay silent, but never when it owes you a result. | The Nag | 1 |

## Memory

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **Learned, with undo** | When the agent teaches itself something, it tells you, and you can take it back. | The Hoarder | 1 |

## First run

| Pattern | What happens | Rules out | Seen in full |
|---|---|---|---|
| **First win in minutes** | A new user gets one finished, real result before any tour. | The Interrogation | 2 |
