export interface TeamMember {
  name: string
  role: string
  image: string
}

export const teamMembers: TeamMember[] = [
  { name: 'John Smith', role: 'Chief Executive Officer', image: '/images/team-john-smith.jpg' },
  { name: 'Sarah Johnson', role: 'Director of Services', image: '/images/team-sarah-johnson.jpg' },
  { name: 'Michael Chen', role: 'Head of Culinary', image: '/images/team-michael-chen.jpg' },
]

