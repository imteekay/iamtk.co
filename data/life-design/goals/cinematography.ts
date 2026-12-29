import type { HaradaGoal } from './types';

export const cinematography: HaradaGoal = {
  slug: 'cinematography',
  name: 'Cinematography',
  tier: 2,
  short: '12 clips, one technique each, by Mar 31',
  goal: 'By Mar 31, have I shot 12 clips of 30 to 60 seconds, one technique each, with a line on what worked and what failed?',
  weekly:
    '1 piece of 45 minutes on Saturday: one technique studied and one clip shot.',
  minimum: 'Skip the week. Sunday is the buffer.',
  startHere: [
    [7, 0],
    [0, 0],
    [6, 0],
  ],
  pillars: [
    {
      id: 'framing',
      title: 'Framing',
      why: 'Where the camera stands decides what the viewer looks at.',
      approach:
        'Decide the subject first. Then move the camera, not only the zoom, until everything else supports it.',
      actions: [
        'Name the subject before pressing record',
        'Shoot one scene from 3 distances',
        'Shoot one scene from 3 heights',
        'Clear the edges of the frame',
        'Place the eyes on the upper third',
        'Try one centered frame on purpose',
        'Use a door or window as a frame',
        'Leave space in the direction of the gaze',
      ],
      example:
        'A cup on a desk: wide shows a workplace, medium shows a habit, close shows steam. Same cup, three different stories.',
      technique: {
        id: 'worked-example',
        apply:
          'Copy one frame from a film as closely as possible. Then shoot the same idea in a different room, without the reference.',
      },
    },
    {
      id: 'depth',
      title: 'Depth of field',
      why: 'Focus tells the viewer what matters and gives a flat picture layers.',
      approach:
        'Change one variable at a time: aperture, distance, then focal length.',
      actions: [
        'Shoot one subject at 3 apertures',
        'Move the subject away from the wall',
        'Put something in the near foreground',
        'Pull focus between 2 objects once',
        'Lock focus before recording',
        'Compare phone blur with lens blur',
        'Shoot one scene with all of it in focus',
        'Note the settings for every take',
      ],
      example:
        'Subject 20 cm from the wall: flat, whatever the lens. Subject 3 metres from the wall: the background softens by itself.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Predict which take will have the softest background, then compare on a large screen.',
      },
    },
    {
      id: 'light',
      title: 'Light',
      why: 'Good light saves an ordinary camera. The reverse is not true.',
      approach:
        'Start with a single source, usually a window. Learn direction first, then softness, then contrast.',
      actions: [
        'Shoot with one window and no lamps',
        'Turn the subject through 4 angles',
        'Turn off the ceiling light',
        'Soften a lamp with a white cloth, kept cool',
        'Use a white board to fill shadows',
        'Set the white balance by hand',
        'Shoot the same spot at 3 times of day',
        'Expose for the face, not for the window',
      ],
      example:
        'Window behind the subject: silhouette. Beside: shape and depth. In front: flat and clean. One window, three moods.',
      technique: {
        id: 'interleaving',
        apply:
          'Pause five films at random. Say where the main light is, whether it is hard or soft, and why.',
      },
    },
    {
      id: 'motion',
      title: 'Camera motion',
      why: 'Movement without a reason is only a distraction.',
      approach:
        'Decide what the move reveals. If the answer is "nothing", keep the camera still.',
      actions: [
        'Shoot a still version of each move',
        'Write what the move reveals',
        'Move slower than feels right',
        'Hold 3 seconds before and after',
        'Brace elbows for handheld shots',
        'Try one push-in on a detail',
        'Try one pan that ends on the subject',
        'Use movement inside a still frame',
      ],
      example:
        'A slow push toward a notebook says "this matters". The same push toward an empty wall asks a question the clip has to answer.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'One move, five takes. Watch after each take and change one thing only: speed, start or end.',
      },
    },
    {
      id: 'color',
      title: 'Color grade',
      why: 'Grading should support the mood, not repair the exposure.',
      approach:
        'Correct first, style second. Keep it lighter than feels right on the first day.',
      actions: [
        'Fix exposure before any style',
        'Fix the white balance before any style',
        'Match 2 clips to the same look',
        'Read the waveform, not only the screen',
        'Keep skin tones natural',
        'Limit the scene to 2 main colors',
        'Lower the effect to half, then compare',
        'Save one simple look and reuse it',
      ],
      example:
        'Before grading, write one word for the mood: "early". Cool shadows and low contrast serve it. Strong orange does not.',
      technique: {
        id: 'spacing',
        apply:
          'Look at the grade again after one day and after one week. If it looks heavy later, reduce it.',
      },
    },
    {
      id: 'editing',
      title: 'Editing',
      why: 'The cut decides the rhythm, and it shows which shots were missing.',
      approach:
        'Keep the clip between 30 and 60 seconds. Every shot has to earn its place.',
      actions: [
        'Keep the final cut under 60 seconds',
        'Start with the strongest shot',
        'Cut on movement when possible',
        'Remove one shot from every version',
        'Record 20 seconds of room sound',
        'Watch once with the sound off',
        'Watch once with the picture off',
        'Export on the same day',
      ],
      example:
        'Making coffee: hands, water, steam, face. Remove the face and it becomes about the coffee. Put it first and it is about the person.',
      technique: {
        id: 'worked-example',
        apply:
          'Take a good 30-second scene and list every cut with its length and reason. Edit my clip to the same rhythm.',
      },
    },
    {
      id: 'reference',
      title: 'Reference study',
      why: 'Watching for pleasure does not teach how it was made.',
      approach:
        'Fifteen minutes on one short scene, with one question that matches the week’s technique.',
      actions: [
        'Study 1 scene for 15 minutes',
        'Choose 1 technique for the week',
        'Pause and guess the camera position',
        'Guess where the light comes from',
        'Draw the frame as a small sketch',
        'Save the timestamp of the best shot',
        'Write why the shot works, in one line',
        'Rewatch it after shooting my version',
      ],
      example:
        '"The light comes from the left and the background is two stops darker, so the eye goes to the face." One line, usable on Saturday.',
      technique: {
        id: 'retrieval',
        apply:
          'Sketch the frame from memory, then compare. What was missing in the sketch is what I had not noticed.',
      },
    },
    {
      id: 'clip-habit',
      title: 'One clip a week',
      why: 'Twelve finished clips teach more than one perfect one.',
      approach:
        'Study for 15 minutes, shoot for 20, review for 10. The choice is made before Saturday.',
      actions: [
        'Shoot 1 clip every Saturday',
        'Choose the subject by Friday',
        'Study 15, shoot 20, review 10 minutes',
        'Use the camera I already have',
        'Charge batteries on Friday night',
        'Write what worked and what failed',
        'Carry the failure into the next clip',
        'Finish the clip even if it is bad',
      ],
      example:
        '"Framing worked, the background was messy." Next week’s clip starts by clearing the background, whatever the technique is.',
      technique: {
        id: 'mastery-rule',
        apply:
          'A technique passes when I can use it on purpose in two different places. If not, it returns later in the 12 weeks.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Fri',
      what: 'Choose the subject and charge the batteries',
    },
    {
      when: 'Sat',
      what: '45 minutes: study one scene, shoot one clip, write one line',
    },
    {
      when: 'Sun',
      what: 'Buffer if Saturday was missed',
    },
  ],
  review: [
    'Is there a finished clip and one line on what worked and what failed?',
    'Watch the clip from four weeks ago next to this one.',
    'Repeat a technique when the same failure shows up twice.',
    'A missed week moves the plan by one week. Do not shoot two to catch up.',
  ],
};
