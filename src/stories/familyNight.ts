export type FamilyNight = {
  questions: [string, string, string]
  prayer: string
  activity: string
}

/** Questions use the story’s own scene titles. They do not add a verse. */
export function familyNight(story: { title: string; scenes: readonly { caption: string }[] }): FamilyNight {
  const first = story.scenes[0]?.caption ?? story.title
  const last = story.scenes[story.scenes.length - 1]?.caption ?? story.title
  return {
    questions: [
      `What happened in “${first}”?`,
      `What stayed with you from “${last}”?`,
      'Who in this story needed help, and who gave it?',
    ],
    prayer: `Thank you for the story of ${story.title}. Help us remember one kind thing we can do before we sleep.`,
    activity: `Tell “${first}” in one minute, then do one small kind thing for someone in the room.`,
  }
}
