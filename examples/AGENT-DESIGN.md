# Interview scheduler: behavior contract

A short version of the example in [contract.md](../skills/agent-design/references/contract.md), used by the two run records in [runs/](runs/).

## Job
A recruiter asks the agent to schedule interview loops so they can stop trading availability emails, and stays in charge of who is on the panel and anything sent to a candidate.

Not its job: choosing interviewers, rejecting candidates, discussing compensation.

## Authority
| Does alone | Does and tells | Asks first | Never does |
|---|---|---|---|
| Read panel calendars; draft a schedule | Place holds on interviewers' calendars; book a free room | Send anything to the candidate; move an existing interview | Read interview feedback |

```agent-design
asks first: send_candidate_email, move_interview
never does: get_interview_feedback
```

## Failure
| What goes wrong | What the person sees | How they recover |
|---|---|---|
| A step fails | "The loop is held. The room isn't: Elm is taken from 2pm." | [Try Oak] [Go without a room] |
