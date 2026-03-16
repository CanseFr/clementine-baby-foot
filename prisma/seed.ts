import bcrypt from 'bcrypt';
import { prisma } from '../lib/prisma';
import { MatchStatus } from '../generated/prisma/enums';

type SeedPlayer = {
  firstName: string;
  lastName: string;
  nickname?: string;
};

type SeedTeam = {
  name: string;
  players: SeedPlayer[];
};

type CreatedTeam = {
  id: string;
  name: string;
};

async function createTeamsWithPlayers(
  tournamentId: string,
  teamsData: SeedTeam[],
): Promise<CreatedTeam[]> {
  const createdTeams: CreatedTeam[] = [];

  for (const teamData of teamsData) {
    const team = await prisma.team.create({
      data: {
        name: teamData.name,
        tournamentId,
        players: {
          create: teamData.players,
        },
      },
      select: {
        id: true,
        name: true,
      },
    });

    createdTeams.push(team);
  }

  return createdTeams;
}

async function main() {
  console.log('🌱 Start seeding...');

  // Nettoyage dans l’ordre des dépendances
  await prisma.match.deleteMany();
  await prisma.player.deleteMany();
  await prisma.team.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.admin.deleteMany();

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.admin.create({
    data: {
      email: 'admin@kingofbar.com',
      username: 'kingofbar-admin',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin created:', admin.email);

  const summerCup = await prisma.tournament.create({
    data: {
      name: 'Summer Babyfoot Cup 2026',
      description:
        'Tournoi estival réunissant des équipes locales autour d’un championnat de baby-foot en round robin.',
      date: new Date('2026-07-12T10:00:00.000Z'),
      adminId: admin.id,
    },
  });

  const officeLeague = await prisma.tournament.create({
    data: {
      name: 'Office League Spring 2026',
      description:
        'Tournoi inter-entreprises avec phase de rencontres aller simple entre toutes les équipes.',
      date: new Date('2026-04-18T09:30:00.000Z'),
      adminId: admin.id,
    },
  });

  const nightTournament = await prisma.tournament.create({
    data: {
      name: 'Friday Night Foosball',
      description:
        'Tournoi convivial du vendredi soir avec matchs rapides et ambiance bar gaming.',
      date: new Date('2026-05-22T18:30:00.000Z'),
      adminId: admin.id,
    },
  });

  const summerTeamsData: SeedTeam[] = [
    {
      name: 'Les Requins',
      players: [
        { firstName: 'Lucas', lastName: 'Martin', nickname: 'Lulu' },
        { firstName: 'Enzo', lastName: 'Petit', nickname: 'Le Mur' },
      ],
    },
    {
      name: 'Les Phénix',
      players: [
        { firstName: 'Nathan', lastName: 'Bernard', nickname: 'Nate' },
        { firstName: 'Tom', lastName: 'Roux', nickname: 'Rocket' },
      ],
    },
    {
      name: 'Les Vipers',
      players: [
        { firstName: 'Noah', lastName: 'Morel', nickname: 'Flash' },
        { firstName: 'Sacha', lastName: 'Garcia', nickname: 'Ice' },
      ],
    },
    {
      name: 'Les Titans',
      players: [
        { firstName: 'Hugo', lastName: 'Simon', nickname: 'Tank' },
        { firstName: 'Ethan', lastName: 'Laurent', nickname: 'Pivot' },
      ],
    },
  ];

  const officeTeamsData: SeedTeam[] = [
    {
      name: 'Dev Smashers',
      players: [
        { firstName: 'Alice', lastName: 'Durand', nickname: 'Ace' },
        { firstName: 'Kevin', lastName: 'Robert', nickname: 'BugZero' },
      ],
    },
    {
      name: 'Scrum Kickers',
      players: [
        { firstName: 'Julie', lastName: 'Moreau', nickname: 'Sprint' },
        { firstName: 'Maxime', lastName: 'Fontaine', nickname: 'Retro' },
      ],
    },
    {
      name: 'API Warriors',
      players: [
        { firstName: 'Sarah', lastName: 'Michel', nickname: 'Token' },
        { firstName: 'Yanis', lastName: 'Bonnet', nickname: 'Proxy' },
      ],
    },
    {
      name: 'Cloud Strikers',
      players: [
        { firstName: 'Lina', lastName: 'Chevalier', nickname: 'Sky' },
        { firstName: 'Mehdi', lastName: 'Lopez', nickname: 'Node' },
      ],
    },
  ];

  const nightTeamsData: SeedTeam[] = [
    {
      name: 'Black Balls',
      players: [
        { firstName: 'Adrien', lastName: 'Fabre', nickname: 'Shadow' },
        { firstName: 'Nina', lastName: 'Masson', nickname: 'Spin' },
      ],
    },
    {
      name: 'Golden Hands',
      players: [
        { firstName: 'Clara', lastName: 'Garnier', nickname: 'Goldie' },
        { firstName: 'Leo', lastName: 'Andre', nickname: 'Grip' },
      ],
    },
    {
      name: 'Bar Legends',
      players: [
        { firstName: 'Milo', lastName: 'Perrin', nickname: 'Legend' },
        { firstName: 'Emma', lastName: 'Renaud', nickname: 'Queen' },
      ],
    },
  ];

  const summerTeams = await createTeamsWithPlayers(
    summerCup.id,
    summerTeamsData,
  );

  const officeTeams = await createTeamsWithPlayers(
    officeLeague.id,
    officeTeamsData,
  );

  const nightTeams = await createTeamsWithPlayers(
    nightTournament.id,
    nightTeamsData,
  );

  await prisma.match.createMany({
    data: [
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[0].id,
        teamBId: summerTeams[1].id,
        date: new Date('2026-07-12T10:30:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 10,
        scoreTeamB: 7,
      },
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[2].id,
        teamBId: summerTeams[3].id,
        date: new Date('2026-07-12T11:00:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 8,
        scoreTeamB: 8,
      },
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[0].id,
        teamBId: summerTeams[2].id,
        date: new Date('2026-07-12T11:30:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[1].id,
        teamBId: summerTeams[3].id,
        date: new Date('2026-07-12T12:00:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[0].id,
        teamBId: summerTeams[3].id,
        date: new Date('2026-07-12T12:30:00.000Z'),
        status: MatchStatus.CANCELLED,
        scoreTeamA: null,
        scoreTeamB: null,
      },
      {
        tournamentId: summerCup.id,
        teamAId: summerTeams[1].id,
        teamBId: summerTeams[2].id,
        date: new Date('2026-07-12T13:00:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
    ],
  });

  await prisma.match.createMany({
    data: [
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[0].id,
        teamBId: officeTeams[1].id,
        date: new Date('2026-04-18T10:00:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 10,
        scoreTeamB: 4,
      },
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[2].id,
        teamBId: officeTeams[3].id,
        date: new Date('2026-04-18T10:30:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 6,
        scoreTeamB: 10,
      },
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[0].id,
        teamBId: officeTeams[2].id,
        date: new Date('2026-04-18T11:00:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 9,
        scoreTeamB: 10,
      },
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[1].id,
        teamBId: officeTeams[3].id,
        date: new Date('2026-04-18T11:30:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 3,
        scoreTeamB: 10,
      },
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[0].id,
        teamBId: officeTeams[3].id,
        date: new Date('2026-04-18T12:00:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
      {
        tournamentId: officeLeague.id,
        teamAId: officeTeams[1].id,
        teamBId: officeTeams[2].id,
        date: new Date('2026-04-18T12:30:00.000Z'),
        status: MatchStatus.CANCELLED,
        scoreTeamA: null,
        scoreTeamB: null,
      },
    ],
  });

  await prisma.match.createMany({
    data: [
      {
        tournamentId: nightTournament.id,
        teamAId: nightTeams[0].id,
        teamBId: nightTeams[1].id,
        date: new Date('2026-05-22T19:00:00.000Z'),
        status: MatchStatus.COMPLETED,
        scoreTeamA: 10,
        scoreTeamB: 2,
      },
      {
        tournamentId: nightTournament.id,
        teamAId: nightTeams[1].id,
        teamBId: nightTeams[2].id,
        date: new Date('2026-05-22T19:30:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
      {
        tournamentId: nightTournament.id,
        teamAId: nightTeams[0].id,
        teamBId: nightTeams[2].id,
        date: new Date('2026-05-22T20:00:00.000Z'),
        status: MatchStatus.UPCOMING,
        scoreTeamA: null,
        scoreTeamB: null,
      },
    ],
  });

  const adminCount = await prisma.admin.count();
  const tournamentCount = await prisma.tournament.count();
  const teamCount = await prisma.team.count();
  const playerCount = await prisma.player.count();
  const matchCount = await prisma.match.count();

  const allAdmins = await prisma.admin.findMany();
  const allTournaments = await prisma.tournament.findMany();

  console.log('All admins:', JSON.stringify(allAdmins, null, 2));
  console.log('All tournaments:', JSON.stringify(allTournaments, null, 2));

  console.log('✅ Seed completed');
  console.log({
    admins: adminCount,
    tournaments: tournamentCount,
    teams: teamCount,
    players: playerCount,
    matches: matchCount,
  });
  console.log('🔐 Admin login: admin@kingofbar.com / admin123');
}

main()
  .catch((error) => {
    console.error('❌ Seed error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
