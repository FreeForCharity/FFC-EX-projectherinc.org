// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'Summer Internship Program',
    description:
      'A selective leadership experience for young women ready to lead, grow, and create impact in their communities.',
  },
  {
    title: 'Partnership and Outreach Internship Program',
    description:
      'This program provides participants with the chance to gain hands-on experience in nonprofit outreach, partnership development, event planning, and community engagement while helping ProjectHER expand its impact nationally.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
