// engine.js
var P = (n, pos, pts, reb, ast, ovr, arc, sc, pm, sp, pd, rim, rb, bd, dur) => ({ n, pos, pts, reb, ast, ovr, arc, a: { sc, pm, sp, pd, rim, rb, bd, dur } });
var TEAMS = [
  { id: "tor19", team: "Toronto Raptors", year: "2018-19", note: "Campioni NBA", players: [
    P("Kawhi Leonard", "SF", 26.6, 7.3, 3.3, 96, "Two-Way Wing", 94, 70, 80, 95, 55, 70, 82, 72),
    P("Kyle Lowry", "PG", 14.2, 4.8, 8.7, 84, "Floor General", 72, 90, 80, 82, 20, 55, 70, 80),
    P("Pascal Siakam", "PF", 16.9, 6.9, 3.1, 82, "Point Forward", 80, 68, 68, 80, 60, 72, 66, 86),
    P("Marc Gasol", "C", 13.6, 7.9, 4.4, 80, "Playmaking Big", 70, 78, 66, 72, 80, 80, 52, 74),
    P("Serge Ibaka", "C", 15, 8.1, 1.4, 78, "Stretch / Rim Protector", 74, 40, 72, 66, 82, 78, 55, 80),
    P("Danny Green", "SG", 10.3, 4, 1.6, 75, "3&D Wing", 66, 45, 88, 84, 25, 52, 35, 82),
    P("Fred VanVleet", "PG", 11, 2.6, 4.8, 74, "Combo Guard", 70, 78, 78, 80, 15, 45, 60, 82)
  ] },
  { id: "mia13", team: "Miami Heat", year: "2012-13", note: "27 vittorie di fila", players: [
    P("LeBron James", "SF", 26.8, 8, 7.3, 98, "Point Forward", 95, 92, 75, 88, 55, 82, 84, 86),
    P("Dwyane Wade", "SG", 21.2, 5, 5.1, 88, "Slasher", 90, 78, 55, 80, 30, 55, 80, 66),
    P("Chris Bosh", "PF", 16.6, 6.8, 1.7, 82, "Stretch Four", 78, 42, 76, 66, 72, 72, 58, 78),
    P("Ray Allen", "SG", 10.9, 2.7, 1.7, 76, "Sharpshooter", 70, 40, 92, 62, 15, 40, 38, 80),
    P("Shane Battier", "SF", 6.5, 3, 1.4, 70, "3&D Wing", 52, 40, 84, 82, 30, 50, 28, 82),
    P("Mario Chalmers", "PG", 8.6, 2.4, 3.5, 68, "Combo Guard", 62, 68, 76, 72, 15, 38, 52, 80)
  ] },
  { id: "sas14", team: "San Antonio Spurs", year: "2013-14", note: "Beautiful Game", players: [
    P("Kawhi Leonard", "SF", 12.8, 6.2, 2, 84, "Two-Way Wing", 78, 55, 78, 90, 50, 68, 55, 80),
    P("Tony Parker", "PG", 16.7, 2.3, 5.7, 84, "Floor General", 82, 84, 62, 68, 15, 40, 72, 72),
    P("Tim Duncan", "C", 15.1, 9.7, 3, 86, "Anchor Big", 80, 68, 40, 80, 86, 86, 62, 76),
    P("Manu Ginobili", "SG", 12.3, 3.4, 4.3, 80, "Combo Creator", 78, 82, 76, 72, 25, 48, 68, 66),
    P("Boris Diaw", "PF", 9.1, 4.1, 2.9, 72, "Playmaking Four", 60, 80, 70, 66, 45, 60, 50, 82),
    P("Danny Green", "SG", 9.1, 3.3, 1.6, 74, "3&D Wing", 64, 45, 88, 82, 28, 50, 34, 84)
  ] },
  { id: "phx05", team: "Phoenix Suns", year: "2004-05", note: "Seven Seconds or Less", players: [
    P("Steve Nash", "PG", 15.5, 3.3, 11.5, 90, "Floor General", 78, 98, 82, 52, 10, 38, 72, 80),
    P("Amar'e Stoudemire", "C", 26, 8.9, 1.6, 86, "Roll Man", 90, 30, 40, 55, 62, 76, 72, 72),
    P("Shawn Marion", "SF", 19.4, 11.3, 1.9, 84, "Do-It-All Wing", 80, 50, 70, 84, 55, 84, 58, 84),
    P("Joe Johnson", "SG", 17.1, 5.1, 3.5, 79, "Wing Scorer", 80, 66, 76, 68, 25, 55, 66, 80),
    P("Quentin Richardson", "SF", 14.9, 6.1, 2.7, 72, "Sharpshooter", 68, 42, 82, 62, 25, 58, 48, 76),
    P("Jim Jackson", "SG", 10.7, 4, 2.5, 66, "Veteran Wing", 62, 52, 70, 64, 22, 50, 44, 78)
  ] },
  { id: "orl09", team: "Orlando Magic", year: "2008-09", note: "Finalisti", players: [
    P("Dwight Howard", "C", 20.6, 13.8, 1.4, 90, "Rim Protector", 80, 28, 15, 72, 94, 92, 62, 90),
    P("Rashard Lewis", "PF", 17.7, 5.7, 2.6, 78, "Stretch Four", 74, 48, 86, 62, 30, 58, 56, 80),
    P("Hedo T\xFCrko\u011Flu", "SF", 16.8, 5.3, 4.9, 77, "Point Forward", 72, 80, 74, 60, 25, 55, 66, 78),
    P("Jameer Nelson", "PG", 16.7, 3.6, 5.4, 76, "Combo Guard", 76, 76, 76, 64, 12, 40, 64, 68),
    P("Rafer Alston", "PG", 12, 3, 5.4, 68, "Playmaker", 60, 72, 70, 68, 12, 36, 55, 78),
    P("Mickael Pietrus", "SG", 10.9, 3.2, 1, 68, "3&D Wing", 62, 38, 80, 78, 30, 48, 40, 80)
  ] },
  { id: "dal11", team: "Dallas Mavericks", year: "2010-11", note: "Campioni NBA", players: [
    P("Dirk Nowitzki", "PF", 23, 7, 2.6, 91, "Stretch Maestro", 92, 55, 86, 55, 40, 68, 74, 82),
    P("Jason Kidd", "PG", 7.9, 4.4, 8.2, 78, "Floor General", 58, 90, 76, 76, 15, 55, 55, 82),
    P("Jason Terry", "SG", 15.8, 2.1, 4.1, 76, "Microwave", 80, 62, 82, 60, 12, 38, 62, 82),
    P("Shawn Marion", "SF", 12.5, 6.9, 2, 76, "Do-It-All Wing", 68, 46, 62, 82, 50, 76, 48, 80),
    P("Tyson Chandler", "C", 10.1, 9.4, 0.4, 78, "Rim Protector", 62, 30, 20, 68, 84, 84, 40, 78),
    P("J.J. Barea", "PG", 9.5, 2, 3.9, 66, "Spark Plug", 70, 68, 68, 52, 10, 30, 58, 74)
  ] },
  { id: "cle16", team: "Cleveland Cavaliers", year: "2015-16", note: "Campioni NBA", players: [
    P("LeBron James", "SF", 25.3, 7.4, 6.8, 97, "Point Forward", 94, 90, 74, 86, 55, 80, 84, 86),
    P("Kyrie Irving", "PG", 19.6, 3, 4.7, 86, "Iso Handler", 92, 76, 80, 58, 12, 38, 82, 72),
    P("Kevin Love", "PF", 16, 9.9, 2.4, 82, "Stretch Four", 78, 56, 84, 52, 40, 84, 62, 76),
    P("Tristan Thompson", "C", 7.8, 9, 0.8, 73, "Roll Man / Glass", 54, 22, 15, 62, 68, 86, 32, 88),
    P("J.R. Smith", "SG", 12.4, 2.8, 1.7, 72, "3&D Gunner", 72, 42, 84, 68, 18, 42, 52, 80),
    P("Iman Shumpert", "SG", 6, 2.6, 1.7, 68, "3&D Wing", 54, 46, 72, 82, 25, 48, 40, 78)
  ] },
  { id: "bos08", team: "Boston Celtics", year: "2007-08", note: "Campioni NBA", players: [
    P("Kevin Garnett", "PF", 18.8, 9.2, 3.4, 89, "Defensive Anchor", 80, 62, 58, 84, 80, 84, 64, 80),
    P("Paul Pierce", "SF", 19.6, 5.1, 4.5, 86, "Wing Scorer", 88, 70, 76, 72, 25, 58, 76, 80),
    P("Ray Allen", "SG", 17.4, 3.7, 3.1, 82, "Sharpshooter", 82, 52, 92, 64, 15, 45, 58, 82),
    P("Rajon Rondo", "PG", 10.6, 4.2, 5.1, 76, "Floor General", 58, 84, 40, 80, 18, 52, 58, 82),
    P("Kendrick Perkins", "C", 6.9, 6.1, 1.2, 68, "Rim Protector", 48, 24, 10, 62, 80, 72, 30, 76),
    P("James Posey", "SF", 7.4, 4.4, 1.6, 70, "3&D Wing", 58, 42, 80, 80, 30, 55, 38, 80)
  ] },
  { id: "hou95", team: "Houston Rockets", year: "1994-95", note: "Campioni NBA", players: [
    P("Hakeem Olajuwon", "C", 27.8, 10.8, 3.5, 95, "Dream Big", 92, 60, 30, 84, 92, 86, 82, 82),
    P("Clyde Drexler", "SG", 21.4, 6.9, 4.4, 85, "Slasher", 86, 72, 62, 76, 35, 66, 72, 76),
    P("Robert Horry", "PF", 10.2, 5.6, 3.4, 74, "3&D Stretch", 62, 55, 80, 76, 45, 62, 42, 82),
    P("Kenny Smith", "PG", 10.4, 2.2, 4.1, 72, "Sharpshooter PG", 66, 72, 82, 56, 12, 34, 52, 80),
    P("Sam Cassell", "PG", 9.5, 2.2, 4.9, 72, "Crafty Guard", 72, 74, 62, 58, 12, 36, 62, 80),
    P("Mario Elie", "SG", 9.7, 3.7, 2.5, 70, "3&D Wing", 62, 52, 76, 76, 25, 50, 42, 82)
  ] },
  { id: "sac02", team: "Sacramento Kings", year: "2001-02", note: "61 vittorie", players: [
    P("Chris Webber", "PF", 24.5, 10.1, 4.8, 88, "Point Forward Big", 86, 76, 52, 68, 55, 80, 72, 72),
    P("Mike Bibby", "PG", 13.7, 3, 5, 78, "Floor General", 76, 80, 78, 62, 12, 40, 60, 82),
    P("Peja Stojakovi\u0107", "SF", 21.2, 5.3, 2, 82, "Sharpshooter", 84, 48, 92, 58, 20, 55, 62, 80),
    P("Vlade Divac", "C", 11.1, 8.4, 3.7, 76, "Playmaking Big", 62, 80, 48, 66, 68, 76, 50, 78),
    P("Doug Christie", "SG", 11.5, 4, 4, 75, "3&D Wing", 62, 62, 74, 84, 28, 55, 46, 82),
    P("Hedo T\xFCrko\u011Flu", "SF", 10.1, 3.5, 1.7, 70, "Combo Forward", 64, 58, 76, 60, 25, 52, 52, 80)
  ] },
  { id: "okc12", team: "Oklahoma City Thunder", year: "2011-12", note: "Finalisti", players: [
    P("Kevin Durant", "SF", 28, 8, 3.5, 94, "Wing Scorer", 96, 62, 86, 72, 50, 68, 80, 82),
    P("Russell Westbrook", "PG", 23.6, 4.6, 5.5, 88, "Athletic Engine", 88, 76, 54, 72, 30, 62, 90, 86),
    P("James Harden", "SG", 16.8, 4.1, 3.7, 84, "Iso Creator", 84, 84, 80, 62, 20, 48, 80, 80),
    P("Serge Ibaka", "C", 9.1, 7.5, 0.5, 76, "Rim Protector", 60, 28, 55, 66, 88, 76, 38, 82),
    P("Thabo Sefolosha", "SG", 4.8, 3.1, 1.3, 68, "3&D Wing", 46, 42, 68, 84, 28, 52, 30, 82),
    P("Kendrick Perkins", "C", 5.1, 6.6, 1.1, 64, "Rim Protector", 42, 24, 8, 60, 76, 70, 28, 74)
  ] },
  { id: "den23", team: "Denver Nuggets", year: "2022-23", note: "Campioni NBA", players: [
    P("Nikola Joki\u0107", "C", 24.5, 11.8, 9.8, 97, "Playmaking Hub", 90, 98, 72, 62, 68, 90, 78, 84),
    P("Jamal Murray", "PG", 20, 4, 6.2, 83, "Shot Creator", 84, 80, 80, 62, 15, 42, 72, 68),
    P("Aaron Gordon", "PF", 16.3, 6.6, 3, 79, "Athletic Connector", 76, 58, 66, 82, 55, 70, 52, 84),
    P("Michael Porter Jr.", "SF", 17.4, 5.5, 1, 78, "Sharpshooter", 76, 40, 88, 60, 30, 64, 48, 70),
    P("Kentavious Caldwell-Pope", "SG", 10.8, 2.4, 2.6, 74, "3&D Wing", 64, 48, 84, 82, 22, 45, 40, 84),
    P("Bruce Brown", "SG", 11.5, 4.1, 3.4, 73, "Connector", 66, 66, 68, 78, 35, 55, 44, 84)
  ] },
  { id: "por00", team: "Portland Trail Blazers", year: "1999-00", note: "A un passo dalle Finals", players: [
    P("Rasheed Wallace", "PF", 16.4, 7, 1.8, 82, "Stretch Anchor", 78, 46, 72, 76, 72, 72, 58, 82),
    P("Scottie Pippen", "SF", 12.5, 6.3, 5, 82, "Point Forward Stopper", 70, 82, 62, 90, 45, 70, 58, 80),
    P("Arvydas Sabonis", "C", 11.8, 7.8, 3.1, 78, "Playmaking Big", 70, 80, 72, 60, 70, 76, 52, 64),
    P("Damon Stoudamire", "PG", 11.7, 2.9, 5, 73, "Floor General", 70, 78, 76, 58, 12, 38, 60, 80),
    P("Steve Smith", "SG", 14.9, 3.3, 2.7, 76, "Sharpshooter", 80, 54, 84, 62, 18, 44, 56, 78),
    P("Bonzi Wells", "SG", 10.9, 4, 1.9, 70, "Slasher", 72, 48, 58, 74, 28, 55, 58, 80)
  ] },
  { id: "nyk94", team: "New York Knicks", year: "1993-94", note: "Finalisti", players: [
    P("Patrick Ewing", "C", 24.5, 11.2, 2.3, 89, "Two-Way Anchor", 86, 52, 42, 72, 88, 84, 76, 82),
    P("John Starks", "SG", 19, 3.1, 5.9, 78, "Volume Gunner", 80, 68, 80, 76, 18, 42, 70, 80),
    P("Charles Oakley", "PF", 11.8, 11.8, 3.4, 75, "Enforcer Glass", 58, 52, 30, 76, 55, 86, 42, 84),
    P("Anthony Mason", "PF", 10, 8.4, 3.7, 74, "Bruiser Connector", 62, 66, 32, 74, 50, 78, 48, 86),
    P("Derek Harper", "PG", 10, 2.5, 5.3, 72, "Two-Way Guard", 62, 76, 66, 80, 15, 40, 52, 82),
    P("Hubert Davis", "SG", 10.2, 1.6, 1.3, 68, "Sharpshooter", 64, 40, 86, 56, 12, 32, 40, 80)
  ] },
  /* ===== TIER 1 ===== */
  { id: "lal85", team: "Los Angeles Lakers", year: "1984-85", note: "Kareem MVP \xB7 Showtime", players: [
    P("Magic Johnson", "PG", 18.3, 6.2, 12.6, 96, "Showtime Maestro", 80, 98, 70, 78, 18, 68, 80, 84),
    P("Kareem Abdul-Jabbar", "C", 22, 7.9, 3.2, 90, "Skyhook", 88, 72, 32, 76, 90, 80, 66, 72),
    P("James Worthy", "SF", 17.6, 5, 3.2, 84, "Slashing Wing", 86, 66, 58, 72, 40, 60, 62, 84),
    P("Byron Scott", "SG", 16, 3.5, 3.1, 76, "Sharpshooter", 78, 60, 82, 68, 15, 40, 52, 82),
    P("Michael Cooper", "SG", 8.9, 3, 5.5, 72, "Defensive Stopper", 56, 66, 72, 90, 28, 48, 32, 84),
    P("Bob McAdoo", "C", 12.9, 4.1, 1.1, 74, "Scoring Big", 82, 48, 58, 58, 55, 60, 58, 72)
  ] },
  { id: "lal87", team: "Los Angeles Lakers", year: "1986-87", note: "Magic MVP \xB7 picco Showtime", players: [
    P("Magic Johnson", "PG", 23.9, 6.3, 12.2, 98, "Showtime Maestro", 88, 99, 72, 78, 15, 68, 82, 84),
    P("Kareem Abdul-Jabbar", "C", 17.5, 6.7, 2.6, 88, "Skyhook", 84, 72, 28, 72, 86, 78, 62, 64),
    P("James Worthy", "SF", 19.4, 5.7, 2.8, 85, "Slashing Wing", 88, 66, 62, 70, 38, 60, 64, 84),
    P("Byron Scott", "SG", 17, 4, 3.4, 78, "Sharpshooter", 80, 62, 84, 68, 15, 40, 55, 82),
    P("Michael Cooper", "SG", 10.5, 3.2, 4.5, 73, "3&D Stopper", 58, 66, 78, 90, 28, 48, 32, 84),
    P("A.C. Green", "PF", 10.8, 7.8, 1.1, 70, "Energy Big", 56, 40, 52, 72, 55, 80, 28, 90)
  ] },
  { id: "lal00", team: "Los Angeles Lakers", year: "1999-00", note: "Shaq MVP \xB7 primo anello", players: [
    P("Shaquille O'Neal", "C", 29.7, 13.6, 3.8, 97, "Diesel", 96, 56, 12, 72, 94, 90, 74, 76),
    P("Kobe Bryant", "SG", 22.5, 6.3, 4.9, 90, "Two-Way Scorer", 92, 76, 80, 88, 30, 52, 80, 80),
    P("Glen Rice", "SF", 15.9, 4.3, 2, 77, "Sharpshooter", 80, 48, 90, 52, 18, 46, 52, 78),
    P("Ron Harper", "PG", 7.4, 3.2, 2.9, 70, "Veteran Wing", 54, 62, 62, 84, 22, 46, 38, 72),
    P("Robert Horry", "PF", 6.8, 5.4, 2, 73, "3&D Stretch", 60, 54, 80, 76, 50, 64, 38, 82),
    P("Derek Fisher", "PG", 6.3, 1.7, 2.8, 68, "Combo Guard", 58, 72, 74, 72, 12, 32, 46, 82)
  ] },
  { id: "lal01", team: "Los Angeles Lakers", year: "2000-01", note: "3peat \xB7 Shaq 28.7", players: [
    P("Shaquille O'Neal", "C", 28.7, 12.7, 3.7, 97, "Diesel", 96, 56, 10, 72, 94, 90, 72, 74),
    P("Kobe Bryant", "SG", 28.5, 5.9, 5, 93, "Two-Way Scorer", 94, 78, 82, 90, 30, 52, 84, 80),
    P("Rick Fox", "SF", 8.7, 4, 3.5, 72, "Connector", 68, 62, 74, 74, 22, 46, 52, 76),
    P("Robert Horry", "PF", 5.9, 5.4, 1.9, 72, "3&D Stretch", 60, 52, 78, 74, 50, 64, 36, 82),
    P("Derek Fisher", "PG", 9.1, 2.2, 3.5, 70, "Combo Guard", 62, 74, 76, 72, 12, 32, 46, 82),
    P("Horace Grant", "PF", 8.5, 7.6, 1.4, 72, "Energy Big", 58, 48, 48, 72, 62, 76, 38, 80)
  ] },
  { id: "chi92", team: "Chicago Bulls", year: "1991-92", note: "Jordan 30.1 \xB7 1\xB0 3peat", players: [
    P("Michael Jordan", "SG", 30.1, 6.4, 6.1, 99, "GOAT Scorer", 98, 82, 76, 96, 35, 60, 92, 84),
    P("Scottie Pippen", "SF", 21, 7.7, 7, 91, "Point Forward Stopper", 82, 88, 70, 92, 38, 68, 74, 82),
    P("Horace Grant", "PF", 14.2, 10, 2.7, 78, "Energy Big", 70, 48, 50, 76, 68, 84, 42, 84),
    P("B.J. Armstrong", "PG", 9.9, 2, 3.2, 68, "Combo Guard", 66, 68, 72, 66, 10, 30, 52, 80),
    P("John Paxson", "PG", 7, 1.4, 3, 68, "Sharpshooter PG", 62, 64, 86, 60, 10, 28, 36, 80),
    P("Bill Cartwright", "C", 8, 5.4, 1.6, 68, "Veteran Big", 58, 46, 40, 68, 72, 70, 36, 70)
  ] },
  { id: "chi98", team: "Chicago Bulls", year: "1997-98", note: "Last Dance \xB7 6\xB0 anello", players: [
    P("Michael Jordan", "SG", 28.7, 5.8, 3.5, 98, "GOAT Scorer", 98, 80, 78, 94, 35, 58, 90, 82),
    P("Scottie Pippen", "SF", 19.1, 5.2, 5.8, 90, "Point Forward Stopper", 84, 88, 72, 94, 40, 62, 76, 80),
    P("Dennis Rodman", "PF", 4.7, 15, 2.9, 82, "Rebound Demon", 30, 42, 20, 76, 70, 98, 28, 72),
    P("Toni Kuko\u010D", "SF", 13.3, 4.8, 4.2, 78, "Point Forward", 78, 76, 80, 58, 28, 52, 58, 74),
    P("Steve Kerr", "PG", 10.9, 1.6, 2.5, 70, "Sharpshooter", 66, 60, 92, 60, 10, 28, 38, 80),
    P("Ron Harper", "PG", 7.8, 3.5, 2.9, 72, "3&D Wing", 58, 58, 62, 84, 22, 46, 44, 70)
  ] },
  { id: "det89", team: "Detroit Pistons", year: "1988-89", note: "Bad Boys \xB7 63 vittorie", players: [
    P("Isiah Thomas", "PG", 18.2, 3.4, 8.3, 90, "Floor General", 86, 94, 72, 80, 12, 40, 84, 76),
    P("Joe Dumars", "SG", 17.2, 2.6, 5.7, 82, "Two-Way Guard", 82, 68, 78, 90, 18, 38, 58, 86),
    P("Mark Aguirre", "SF", 15.5, 3.6, 2, 78, "Wing Scorer", 84, 58, 72, 58, 30, 52, 68, 72),
    P("Bill Laimbeer", "C", 13.7, 9.6, 1.9, 78, "Stretch Enforcer", 70, 52, 62, 66, 72, 84, 52, 80),
    P("Dennis Rodman", "PF", 9, 9.4, 1.9, 78, "Rebound Demon", 50, 42, 22, 76, 62, 92, 28, 82),
    P("Vinnie Johnson", "SG", 13.8, 2.9, 3.4, 74, "Microwave", 80, 62, 70, 64, 12, 36, 64, 76)
  ] },
  { id: "bos84", team: "Boston Celtics", year: "1983-84", note: "Bird MVP \xB7 anello", players: [
    P("Larry Bird", "SF", 24.2, 10.1, 6.6, 97, "Hick from French Lick", 90, 88, 86, 76, 28, 80, 78, 82),
    P("Kevin McHale", "PF", 18.4, 7.4, 1.4, 88, "Post Wizard", 90, 62, 52, 72, 76, 76, 60, 80),
    P("Robert Parish", "C", 19, 10.7, 2.2, 84, "Anchor Big", 80, 54, 42, 72, 84, 84, 52, 78),
    P("Dennis Johnson", "PG", 13.2, 3.7, 4, 80, "Two-Way Guard", 76, 80, 68, 88, 18, 48, 66, 82),
    P("Danny Ainge", "SG", 10.8, 2.6, 4.2, 74, "Sharpshooter", 72, 68, 82, 68, 12, 35, 60, 82),
    P("Cedric Maxwell", "PF", 11.9, 5.9, 2.3, 74, "Crafty Forward", 74, 56, 48, 64, 52, 62, 52, 80)
  ] },
  { id: "phi83", team: "Philadelphia 76ers", year: "1982-83", note: "Moses MVP \xB7 4-1 sweep", players: [
    P("Moses Malone", "C", 24.5, 15.3, 1.3, 94, "Glass Eater MVP", 88, 50, 40, 72, 76, 96, 68, 86),
    P("Julius Erving", "SF", 21.4, 6.8, 3.7, 92, "Dr. J", 90, 76, 72, 80, 50, 68, 72, 82),
    P("Andrew Toney", "SG", 19.7, 2.8, 4.5, 80, "Boston Strangler", 88, 70, 80, 68, 15, 38, 72, 64),
    P("Maurice Cheeks", "PG", 12.5, 2.8, 6.9, 78, "Two-Way Floor General", 70, 84, 68, 82, 12, 38, 60, 86),
    P("Bobby Jones", "PF", 9, 4.5, 2.5, 74, "Defensive Forward", 62, 56, 68, 82, 52, 56, 36, 82),
    P("Clint Richardson", "SG", 8.8, 2.4, 3, 68, "Role Wing", 64, 58, 62, 70, 15, 40, 42, 80)
  ] },
  { id: "gsw15", team: "Golden State Warriors", year: "2014-15", note: "Curry MVP \xB7 primo anello", players: [
    P("Stephen Curry", "PG", 23.8, 4.3, 7.7, 94, "Baby-Faced Assassin", 90, 90, 96, 62, 10, 38, 76, 78),
    P("Klay Thompson", "SG", 21.7, 3.2, 2.9, 86, "Splash Brother", 88, 52, 92, 80, 15, 42, 52, 84),
    P("Draymond Green", "PF", 11.7, 8.2, 3.7, 84, "Point Five", 62, 84, 60, 88, 62, 78, 70, 86),
    P("Andre Iguodala", "SF", 7.8, 3.3, 3, 78, "FMVP Stopper", 60, 68, 70, 88, 28, 52, 52, 82),
    P("Andrew Bogut", "C", 6.3, 8, 2.7, 76, "Rim Protector", 52, 62, 20, 72, 86, 80, 40, 70),
    P("Harrison Barnes", "SF", 10.1, 5.5, 1.5, 73, "3&D Wing", 72, 48, 76, 70, 30, 52, 46, 82)
  ] },
  { id: "gsw16", team: "Golden State Warriors", year: "2015-16", note: "73-9 \xB7 Curry unanime MVP", players: [
    P("Stephen Curry", "PG", 30.1, 5.4, 6.7, 97, "Unanimous MVP", 92, 90, 99, 64, 10, 38, 78, 80),
    P("Klay Thompson", "SG", 22.1, 3.8, 2.1, 88, "Splash Brother", 90, 54, 94, 82, 15, 42, 54, 86),
    P("Draymond Green", "PF", 14, 9.5, 7.4, 86, "Point Five", 66, 86, 64, 90, 64, 80, 72, 88),
    P("Andre Iguodala", "SF", 7, 4.6, 3.4, 78, "Veteran Stopper", 60, 70, 70, 88, 28, 52, 52, 82),
    P("Harrison Barnes", "SF", 11.7, 4.9, 1.8, 74, "3&D Wing", 72, 50, 76, 70, 30, 50, 48, 80),
    P("Andrew Bogut", "C", 5.4, 7, 2.3, 74, "Rim Protector", 50, 60, 18, 70, 84, 78, 38, 68)
  ] },
  { id: "mil21", team: "Milwaukee Bucks", year: "2020-21", note: "Giannis FMVP \xB7 anello", players: [
    P("Giannis Antetokounmpo", "PF", 28.1, 11, 5.9, 97, "Greek Freak", 90, 76, 30, 86, 62, 84, 78, 88),
    P("Khris Middleton", "SF", 20.4, 6, 5.4, 84, "Two-Way Wing", 82, 76, 82, 70, 18, 54, 66, 80),
    P("Jrue Holiday", "PG", 17.7, 4.5, 6.1, 82, "Point of Attack", 76, 82, 72, 90, 15, 46, 68, 80),
    P("Brook Lopez", "C", 12.3, 5, 1.2, 76, "Stretch Rim Protector", 72, 50, 72, 64, 82, 62, 50, 76),
    P("Bobby Portis", "PF", 11.4, 7.1, 1.2, 74, "Energy Stretch", 74, 46, 72, 62, 62, 74, 52, 82),
    P("P.J. Tucker", "PF", 4.4, 3.3, 1.5, 70, "3&D Glue", 44, 46, 72, 82, 45, 56, 26, 84)
  ] },
  { id: "lal20", team: "Los Angeles Lakers", year: "2019-20", note: "LeBron/AD \xB7 bubble", players: [
    P("LeBron James", "SF", 25.3, 7.8, 10.2, 96, "King James", 92, 94, 70, 82, 50, 76, 82, 84),
    P("Anthony Davis", "PF", 26.1, 9.3, 3.2, 95, "Unibrow", 92, 66, 72, 88, 86, 82, 72, 76),
    P("Kentavious Caldwell-Pope", "SG", 9.3, 2.1, 1.6, 72, "3&D Wing", 68, 48, 82, 76, 15, 38, 46, 80),
    P("Rajon Rondo", "PG", 7.1, 3, 5, 72, "Playoff Rondo", 56, 88, 40, 72, 12, 40, 62, 74),
    P("Danny Green", "SG", 8, 3.3, 1.3, 70, "3&D Vet", 52, 50, 84, 80, 15, 42, 32, 82),
    P("Dwight Howard", "C", 7.5, 7.3, 0.7, 72, "Energy Rim", 58, 28, 12, 68, 82, 80, 40, 80)
  ] },
  { id: "phi01", team: "Philadelphia 76ers", year: "2000-01", note: "Iverson MVP \xB7 31.1 pt", players: [
    P("Allen Iverson", "SG", 31.1, 3.8, 4.6, 96, "The Answer", 96, 88, 72, 80, 12, 40, 90, 82),
    P("Dikembe Mutombo", "C", 11.7, 11.7, 1, 86, "Mount Mutombo", 60, 48, 10, 76, 96, 88, 44, 78),
    P("Aaron McKie", "SG", 11.6, 5, 4.9, 74, "Two-Way Guard", 70, 68, 68, 78, 18, 44, 52, 80),
    P("Eric Snow", "PG", 9.6, 3, 7.4, 70, "Defensive PG", 54, 78, 50, 76, 10, 36, 52, 84),
    P("Tyrone Hill", "PF", 8.3, 9.6, 0.8, 70, "Glass Cleaner", 54, 38, 20, 68, 60, 82, 34, 80),
    P("Theo Ratliff", "C", 12.4, 8.3, 0.8, 74, "Shot Blocker", 64, 40, 18, 66, 88, 72, 42, 68)
  ] },
  /* ===== TIER 2 ===== */
  { id: "lal72", team: "Los Angeles Lakers", year: "1971-72", note: "33 vittorie di fila \xB7 69-13", players: [
    P("Jerry West", "PG", 25.8, 4.2, 9.7, 94, "Mr. Clutch", 90, 92, 80, 84, 15, 45, 80, 76),
    P("Gail Goodrich", "SG", 25.9, 3, 4.5, 82, "Scoring Guard", 88, 72, 76, 66, 12, 35, 72, 80),
    P("Wilt Chamberlain", "C", 14.8, 19.2, 4, 94, "The Big Dipper", 82, 68, 22, 72, 92, 98, 60, 82),
    P("Jim McMillian", "SF", 18.8, 6.5, 2.7, 76, "Two-Way Wing", 82, 56, 68, 62, 22, 55, 55, 78),
    P("Happy Hairston", "PF", 13.1, 13.1, 1.9, 74, "Glass Cleaner", 66, 42, 40, 66, 56, 86, 44, 80),
    P("Pat Riley", "SG", 6.7, 1.6, 1.7, 66, "Reserve Wing", 62, 58, 68, 60, 15, 34, 44, 76)
  ] },
  { id: "lal80", team: "Los Angeles Lakers", year: "1979-80", note: "Kareem MVP \xB7 Magic rookie", players: [
    P("Kareem Abdul-Jabbar", "C", 24.8, 10.8, 4.5, 97, "Skyhook Prime", 92, 72, 28, 80, 94, 88, 66, 82),
    P("Magic Johnson", "PG", 18, 7.7, 7.3, 94, "Rookie Phenom", 78, 94, 68, 72, 20, 72, 78, 88),
    P("Jamaal Wilkes", "SF", 20, 6.8, 2.7, 80, "Silk", 82, 58, 72, 68, 28, 55, 54, 82),
    P("Norm Nixon", "PG", 17.6, 2.5, 9, 80, "Speedy Floor General", 78, 82, 68, 66, 10, 36, 68, 82),
    P("Michael Cooper", "SG", 8.5, 2.6, 3.3, 68, "Defensive Wing", 52, 62, 70, 86, 25, 44, 30, 82),
    P("Jim Chones", "C", 10.7, 6.9, 1.4, 70, "Role Big", 62, 44, 38, 62, 68, 72, 38, 74)
  ] },
  { id: "bos66", team: "Boston Celtics", year: "1965-66", note: "Russell \xB7 8\xB0 titolo di fila", players: [
    P("Bill Russell", "C", 12.9, 22.8, 4.8, 96, "Defensive God", 62, 72, 20, 80, 98, 98, 48, 84),
    P("John Havlicek", "SF", 18.3, 6, 4.9, 86, "Hondo Motor", 84, 72, 72, 82, 18, 52, 66, 92),
    P("Sam Jones", "SG", 23.5, 4.3, 2.6, 84, "Mr. Clutch Bank", 88, 64, 76, 72, 10, 38, 68, 82),
    P("Tom Sanders", "PF", 12.3, 7.7, 1.5, 74, "Defensive Forward", 60, 46, 52, 82, 50, 60, 38, 84),
    P("K.C. Jones", "PG", 8.6, 3.5, 5.6, 74, "Defensive PG", 52, 78, 52, 86, 10, 38, 46, 84),
    P("Don Nelson", "SF", 10.2, 4.5, 1.2, 70, "Crafty Wing", 70, 52, 64, 60, 22, 52, 46, 80)
  ] },
  { id: "lal69", team: "Los Angeles Lakers", year: "1968-69", note: "West/Baylor/Wilt \xB7 Finals", players: [
    P("Jerry West", "PG", 25.9, 4.5, 6.9, 95, "Mr. Clutch", 90, 90, 80, 84, 15, 45, 80, 76),
    P("Wilt Chamberlain", "C", 20.5, 21.1, 4.5, 96, "The Big Dipper", 86, 72, 20, 76, 94, 98, 62, 80),
    P("Elgin Baylor", "SF", 24.8, 10.6, 5.4, 90, "Aerial Pioneer", 88, 76, 68, 76, 28, 80, 74, 60),
    P("Mel Counts", "C", 11.1, 7.6, 1.9, 70, "Reserve Big", 64, 48, 56, 60, 58, 70, 42, 78),
    P("Johnny Egan", "PG", 7.4, 1.6, 3, 66, "Backup Guard", 62, 72, 64, 62, 10, 30, 50, 80),
    P("Keith Erickson", "SG", 8, 4, 2.3, 68, "Two-Way Wing", 60, 56, 62, 72, 20, 48, 44, 80)
  ] },
  { id: "nyk70", team: "New York Knicks", year: "1969-70", note: "Reed MVP \xB7 primo anello", players: [
    P("Walt Frazier", "PG", 20.9, 6, 8.2, 88, "Clyde", 82, 84, 72, 90, 12, 46, 72, 88),
    P("Willis Reed", "C", 21.7, 13.9, 2, 86, "The Captain", 82, 60, 52, 74, 76, 84, 56, 72),
    P("Dave DeBusschere", "PF", 14.6, 10, 3, 82, "Two-Way Forward", 74, 56, 60, 82, 52, 84, 52, 84),
    P("Bill Bradley", "SF", 14.5, 3.8, 4, 74, "Princeton Wing", 72, 62, 72, 72, 15, 42, 50, 84),
    P("Dick Barnett", "SG", 14.9, 2.6, 3.6, 72, "Fall-Back Baby", 76, 60, 72, 68, 10, 34, 58, 76),
    P("Cazzie Russell", "SG", 11.5, 3.5, 1.6, 70, "Instant Offense", 74, 52, 74, 60, 15, 40, 54, 76)
  ] },
  { id: "nyk73", team: "New York Knicks", year: "1972-73", note: "Frazier/Monroe \xB7 2\xB0 anello", players: [
    P("Walt Frazier", "PG", 21.1, 5.9, 7.3, 88, "Clyde", 84, 84, 72, 90, 12, 46, 72, 88),
    P("Earl Monroe", "SG", 15.5, 2.9, 3.9, 82, "Black Jesus", 86, 76, 72, 68, 12, 38, 72, 76),
    P("Dave DeBusschere", "PF", 16.3, 10.2, 3.5, 82, "Two-Way Forward", 76, 56, 62, 82, 52, 84, 52, 84),
    P("Bill Bradley", "SF", 16.1, 4.1, 4.5, 76, "Princeton Wing", 74, 64, 72, 72, 15, 44, 52, 84),
    P("Jerry Lucas", "C", 9.9, 7.7, 4, 76, "Stretch Big Pioneer", 70, 66, 72, 62, 55, 76, 48, 82),
    P("Earl Monroe", "SG", 11.9, 2.3, 3, 70, "Reserve Scorer", 72, 58, 66, 60, 12, 34, 58, 76)
  ] },
  { id: "sea96", team: "Seattle SuperSonics", year: "1995-96", note: "Payton/Kemp \xB7 64 vittorie", players: [
    P("Gary Payton", "PG", 19.3, 4.2, 7.5, 88, "The Glove", 84, 90, 64, 96, 12, 42, 80, 84),
    P("Shawn Kemp", "PF", 19.6, 11.4, 2.2, 86, "Reign Man", 84, 54, 52, 70, 74, 88, 64, 76),
    P("Detlef Schrempf", "SF", 17.1, 7.2, 4.4, 80, "Versatile Forward", 78, 68, 76, 60, 28, 62, 58, 80),
    P("Hersey Hawkins", "SG", 15.6, 4, 2.5, 76, "Sharpshooter", 74, 56, 84, 72, 12, 40, 54, 82),
    P("Sam Perkins", "C", 10.9, 4.9, 1.4, 74, "Stretch Big", 68, 52, 80, 66, 50, 58, 46, 82),
    P("Nate McMillan", "PG", 6.6, 4.1, 6.5, 70, "Defensive Connector", 46, 76, 58, 80, 12, 42, 44, 80)
  ] },
  { id: "ind00", team: "Indiana Pacers", year: "1999-00", note: "Reggie Miller \xB7 Finals", players: [
    P("Reggie Miller", "SG", 18.1, 3.3, 2.3, 84, "Knick Killer", 80, 62, 94, 68, 12, 36, 66, 84),
    P("Jalen Rose", "SF", 18.2, 4.8, 4, 80, "Point Forward", 80, 72, 68, 64, 18, 48, 68, 82),
    P("Rik Smits", "C", 12.9, 5.4, 1.4, 78, "Dunking Dutchman", 78, 52, 62, 58, 78, 68, 52, 70),
    P("Dale Davis", "PF", 10, 9.9, 1, 74, "Glass & Rim", 58, 38, 20, 70, 74, 86, 40, 84),
    P("Mark Jackson", "PG", 9, 4.1, 8, 74, "Veteran Floor General", 60, 86, 60, 66, 12, 44, 58, 84),
    P("Travis Best", "PG", 9.6, 1.9, 4.3, 70, "Spark Guard", 66, 74, 68, 68, 10, 32, 56, 80)
  ] },
  { id: "uta98", team: "Utah Jazz", year: "1997-98", note: "Stockton & Malone", players: [
    P("Karl Malone", "PF", 27, 10.3, 3.9, 93, "Power Scorer", 90, 58, 62, 72, 80, 84, 60, 90),
    P("John Stockton", "PG", 12, 2.6, 8.5, 86, "Floor General", 70, 92, 74, 78, 18, 46, 86, 86),
    P("Jeff Hornacek", "SG", 14.2, 3, 4.1, 78, "Sharpshooter", 72, 66, 86, 66, 16, 40, 64, 80),
    P("Bryon Russell", "SF", 10.8, 3.9, 1.6, 72, "3&D Wing", 62, 42, 78, 82, 30, 52, 46, 82),
    P("Greg Ostertag", "C", 7.2, 7.4, 0.9, 68, "Rim Protector", 46, 30, 30, 58, 82, 80, 28, 76),
    P("Howard Eisley", "PG", 7.8, 1.6, 3.4, 68, "Combo Guard", 60, 72, 72, 66, 15, 38, 68, 80)
  ] },
  { id: "phx07", team: "Phoenix Suns", year: "2006-07", note: "Seven Seconds or Less", players: [
    P("Steve Nash", "PG", 18.6, 3.5, 11.6, 88, "Floor General", 74, 92, 84, 56, 15, 42, 90, 80),
    P("Amar'e Stoudemire", "C", 20.4, 9.6, 1, 85, "Roll Big", 82, 44, 56, 58, 78, 78, 50, 78),
    P("Shawn Marion", "SF", 17.5, 9.8, 1.8, 82, "Point Forward", 74, 56, 74, 82, 56, 78, 60, 84),
    P("Raja Bell", "SG", 14.7, 3.2, 2.5, 74, "3&D Wing", 66, 48, 84, 82, 22, 46, 52, 80),
    P("Leandro Barbosa", "SG", 18.1, 2.6, 4, 76, "Microwave", 80, 68, 80, 60, 18, 38, 76, 78),
    P("Boris Diaw", "PF", 9.7, 4.6, 4.7, 72, "Playmaking Big", 62, 80, 74, 66, 52, 62, 72, 80)
  ] },
  { id: "hou18", team: "Houston Rockets", year: "2017-18", note: "65 vittorie", players: [
    P("James Harden", "SG", 30.4, 5.4, 8.8, 91, "Shot Creator", 88, 84, 80, 62, 20, 50, 86, 82),
    P("Chris Paul", "PG", 18.6, 5.4, 7.9, 86, "Floor General", 78, 86, 80, 80, 18, 46, 86, 74),
    P("Clint Capela", "C", 13.9, 10.8, 0.9, 80, "Roll Big", 82, 40, 46, 62, 82, 84, 50, 84),
    P("Trevor Ariza", "SF", 11.7, 4.4, 1.6, 75, "3&D Wing", 60, 46, 82, 82, 30, 54, 52, 82),
    P("Eric Gordon", "SG", 18, 2.5, 2.2, 75, "Microwave", 76, 56, 80, 58, 20, 40, 70, 74),
    P("P.J. Tucker", "PF", 6.1, 5.6, 1.3, 72, "3&D Wing", 50, 42, 78, 84, 46, 66, 40, 84)
  ] },
  { id: "orl10", team: "Orlando Magic", year: "2009-10", note: "Spread & Howard", players: [
    P("Dwight Howard", "C", 18.3, 13.2, 1.8, 90, "Anchor Big", 84, 42, 40, 66, 90, 90, 46, 86),
    P("Vince Carter", "SG", 16.6, 3.9, 3.1, 80, "Shot Creator", 82, 66, 76, 62, 28, 50, 80, 72),
    P("Rashard Lewis", "PF", 14.1, 5, 1.7, 78, "Stretch Four", 70, 46, 86, 62, 40, 60, 52, 80),
    P("Jameer Nelson", "PG", 12.6, 3, 4.5, 75, "Combo Guard", 70, 78, 78, 62, 16, 42, 76, 78),
    P("Mickael Pietrus", "SF", 8.8, 3, 0.9, 70, "3&D Wing", 58, 38, 80, 80, 26, 50, 46, 80),
    P("J.J. Redick", "SG", 9.6, 1.9, 1.9, 71, "Sharpshooter", 64, 48, 88, 56, 15, 38, 56, 80)
  ] },
  { id: "njn03", team: "New Jersey Nets", year: "2002-03", note: "Finals, Kidd al timone", players: [
    P("Jason Kidd", "PG", 18.7, 6.3, 8.9, 89, "Floor General", 76, 94, 70, 84, 22, 62, 90, 82),
    P("Kenyon Martin", "PF", 16.7, 8.3, 2.4, 82, "Two-Way Forward", 78, 48, 54, 82, 70, 80, 52, 84),
    P("Richard Jefferson", "SF", 15.5, 5.5, 2.6, 80, "Slasher", 80, 54, 70, 70, 42, 60, 68, 84),
    P("Kerry Kittles", "SG", 10.8, 3.4, 2.3, 74, "3&D Wing", 66, 52, 78, 80, 28, 52, 58, 80),
    P("Lucious Harris", "SG", 9.9, 2.6, 1.9, 68, "Sharpshooter", 62, 52, 78, 62, 18, 42, 58, 78),
    P("Jason Collins", "C", 5.7, 5.8, 0.9, 66, "Rim Protector", 42, 38, 28, 66, 76, 74, 30, 80)
  ] },
  { id: "sas03", team: "San Antonio Spurs", year: "2002-03", note: "Duncan + Admiral", players: [
    P("Tim Duncan", "C", 23.3, 12.9, 3.9, 94, "Anchor Big", 88, 72, 46, 78, 90, 90, 58, 84),
    P("Tony Parker", "PG", 15.5, 2.6, 5.3, 80, "Floor General", 80, 82, 58, 62, 16, 40, 80, 80),
    P("David Robinson", "C", 8.5, 7.9, 1.7, 80, "Rim Protector", 66, 48, 40, 72, 86, 82, 44, 72),
    P("Stephen Jackson", "SF", 11.8, 3.6, 2.8, 74, "3&D Wing", 70, 54, 76, 72, 30, 52, 62, 80),
    P("Manu Ginobili", "SG", 7.6, 2.3, 2, 76, "Shot Creator", 74, 72, 74, 70, 24, 44, 82, 72),
    P("Bruce Bowen", "SF", 7, 2.9, 1.4, 70, "3&D Wing", 48, 38, 78, 88, 28, 48, 40, 84)
  ] },
  { id: "cle09", team: "Cleveland Cavaliers", year: "2008-09", note: "66 vittorie, LeBron MVP", players: [
    P("LeBron James", "SF", 28.4, 7.6, 7.2, 97, "Point Forward", 94, 88, 76, 84, 52, 76, 90, 88),
    P("Mo Williams", "PG", 17.8, 2.9, 4.1, 78, "Combo Guard", 78, 76, 82, 60, 16, 40, 76, 78),
    P("Zydrunas Ilgauskas", "C", 12.9, 7.5, 1.3, 76, "Stretch / Rim Protector", 70, 42, 72, 58, 80, 80, 38, 72),
    P("Delonte West", "SG", 11.7, 3.2, 3.6, 73, "3&D Wing", 66, 64, 78, 78, 22, 46, 62, 78),
    P("Anderson Varejao", "PF", 8.6, 7.2, 1, 72, "Energy Big", 58, 40, 34, 72, 72, 80, 40, 84),
    P("Daniel Gibson", "PG", 8, 1.7, 1.9, 68, "Sharpshooter", 60, 52, 84, 58, 15, 36, 58, 76)
  ] },
  { id: "phx93", team: "Phoenix Suns", year: "1992-93", note: "Barkley MVP, Finals", players: [
    P("Charles Barkley", "PF", 25.6, 12.2, 5.1, 93, "Point Forward", 90, 74, 62, 68, 70, 86, 76, 84),
    P("Kevin Johnson", "PG", 16.1, 3.1, 7.8, 84, "Floor General", 78, 88, 60, 66, 18, 44, 88, 80),
    P("Dan Majerle", "SG", 16.9, 4, 3.8, 78, "3&D Wing", 68, 58, 82, 80, 30, 54, 58, 84),
    P("Tom Chambers", "PF", 12.2, 4.1, 1.4, 72, "Power Scorer", 76, 44, 66, 56, 58, 62, 48, 76),
    P("Cedric Ceballos", "SF", 12.8, 5.5, 1, 72, "Slasher", 76, 40, 52, 58, 52, 64, 54, 80),
    P("Danny Ainge", "SG", 11.4, 2.5, 3.7, 72, "Sharpshooter", 66, 66, 84, 60, 18, 40, 70, 78)
  ] },
  { id: "sea94", team: "Seattle SuperSonics", year: "1993-94", note: "63 vittorie, Payton & Kemp", players: [
    P("Shawn Kemp", "PF", 18.1, 10.8, 2.6, 86, "Power Big", 84, 50, 48, 66, 76, 84, 56, 86),
    P("Gary Payton", "PG", 16.5, 3.3, 6, 86, "Two-Way Guard", 78, 84, 58, 90, 20, 48, 86, 84),
    P("Detlef Schrempf", "SF", 15, 5.4, 3.6, 80, "Stretch Four", 74, 72, 78, 66, 46, 64, 64, 80),
    P("Kendall Gill", "SG", 14.5, 4.2, 3.3, 75, "Slasher", 74, 56, 62, 72, 32, 52, 66, 78),
    P("Sam Perkins", "C", 11.7, 5, 1.5, 73, "Stretch / Rim Protector", 64, 44, 80, 60, 68, 68, 40, 78),
    P("Nate McMillan", "PG", 6.5, 3.5, 5, 70, "Combo Guard", 52, 74, 72, 82, 22, 48, 72, 80)
  ] },
  { id: "lac14", team: "Los Angeles Clippers", year: "2013-14", note: "Lob City", players: [
    P("Chris Paul", "PG", 19.1, 4.3, 10.7, 89, "Floor General", 82, 92, 80, 84, 18, 46, 92, 76),
    P("Blake Griffin", "PF", 24.1, 9.5, 3.9, 86, "Point Forward", 86, 68, 58, 62, 68, 80, 68, 82),
    P("DeAndre Jordan", "C", 10.4, 13.6, 0.9, 80, "Anchor Big", 78, 34, 30, 60, 86, 90, 40, 86),
    P("J.J. Redick", "SG", 15.2, 2.1, 2.2, 76, "Sharpshooter", 72, 52, 90, 58, 16, 38, 60, 72),
    P("Jamal Crawford", "SG", 18.6, 2, 3.2, 76, "Microwave", 82, 66, 78, 56, 18, 38, 84, 76),
    P("Matt Barnes", "SF", 10.1, 4.4, 2.5, 71, "3&D Wing", 60, 48, 78, 80, 30, 56, 52, 80)
  ] },
  { id: "hou94", team: "Houston Rockets", year: "1993-94", note: "Campioni, Dream MVP", players: [
    P("Hakeem Olajuwon", "C", 27.3, 11.9, 3.6, 95, "Anchor Big", 90, 60, 40, 80, 92, 88, 56, 86),
    P("Otis Thorpe", "PF", 14, 10.6, 2.1, 76, "Energy Big", 70, 44, 34, 64, 74, 80, 46, 86),
    P("Vernon Maxwell", "SG", 13.4, 2.9, 4, 74, "Microwave", 76, 64, 72, 64, 24, 40, 74, 78),
    P("Kenny Smith", "PG", 10.8, 1.8, 3.9, 74, "Combo Guard", 64, 76, 76, 56, 16, 36, 76, 80),
    P("Robert Horry", "SF", 9.9, 5.4, 3.4, 73, "3&D Wing", 58, 50, 78, 78, 34, 60, 52, 80),
    P("Mario Elie", "SG", 8.9, 3.2, 2.5, 71, "3&D Wing", 60, 52, 76, 76, 26, 46, 54, 80)
  ] },
  { id: "ind04", team: "Indiana Pacers", year: "2003-04", note: "61 vittorie, difesa di ferro", players: [
    P("Jermaine O'Neal", "C", 20.1, 10, 2.1, 86, "Anchor Big", 82, 44, 40, 70, 84, 82, 48, 80),
    P("Ron Artest", "SF", 18.3, 5.3, 3.7, 82, "Two-Way Forward", 78, 56, 70, 90, 44, 60, 66, 78),
    P("Reggie Miller", "SG", 10, 2.4, 2.5, 78, "Sharpshooter", 66, 52, 90, 60, 16, 38, 56, 84),
    P("Jamaal Tinsley", "PG", 8.3, 4, 6.8, 74, "Floor General", 64, 84, 66, 70, 18, 46, 84, 74),
    P("Al Harrington", "PF", 13.3, 6.4, 1.7, 73, "Power Scorer", 74, 46, 72, 60, 52, 64, 56, 80),
    P("Jeff Foster", "PF", 5.6, 7.7, 1, 70, "Energy Big", 46, 38, 30, 66, 70, 82, 34, 82)
  ] }
];
var LEGENDS = [
  {
    round: "1\xB0 Turno",
    team: "Detroit Pistons",
    year: "2003-04",
    str: 64,
    tactic: "targetScorer",
    desc: "Difesa di squadra spietata. Soffocano la tua prima opzione e ti costringono a vincere con i comprimari."
  },
  {
    round: "Semifinali",
    team: "Boston Celtics",
    year: "1985-86",
    str: 67,
    tactic: "frontcourt",
    desc: "Front court leggendario (Bird-McHale-Parish). Puniscono ogni debolezza a rimbalzo e nel pitturato."
  },
  {
    round: "Finali di Conference",
    team: "Chicago Bulls",
    year: "1995-96",
    str: 70,
    tactic: "ballhandler",
    desc: "72-10. Raddoppiano il tuo unico creatore e mandano in tilt l'attacco se manca un playmaker secondario."
  },
  {
    round: "NBA Finals",
    team: "Golden State Warriors",
    year: "2016-17",
    str: 73,
    tactic: "spacing",
    desc: "Death lineup. Spaziatura mortale: senza tiro e difesa perimetrale, ti seppelliscono da tre."
  }
];
var GM_NAMES = ["TU", "GM Falchi", "GM Lupi", "GM Tempesta"];
var GM_PERSONAS = {
  "GM Falchi": { e: "\u{1F985}", taunts: ["Mi serviva un tiratore. Anche a te, vero?", "Gli occhi del falco vedono le tue falle prima di te.", "Niente di personale. Solo draft."] },
  "GM Lupi": { e: "\u{1F43A}", taunts: ["Il branco ringrazia per il regalo.", "Lo tenevi d'occhio? Peccato.", "Questa pick la ululeremo tutta la stagione."] },
  "GM Tempesta": { e: "\u26C8\uFE0F", taunts: ["Quel ruolo resta scoperto. Che peccato.", "Previsioni: pioggia di triple sul tuo perimetro.", "La tempesta colpisce dove fa pi\xF9 male."] }
};
var gmEmoji = (label) => GM_PERSONAS[label] ? GM_PERSONAS[label].e + " " : "";
var USER_NAME = "TU";
var setUserName = (x) => {
  USER_NAME = x;
};
var DIFFS = {
  // cpuJitter = ampiezza (±) del rumore casuale sulla pick CPU (più basso = più ottimale)
  // cpuDeny   = peso dell'hate-drafting: quanto la CPU punta a negarti il tuo punto debole
  GM: { key: "GM", label: "GM", leagueAvg: 54, bossAdj: -3, vr: 10, cpuJitter: 3, cpuDeny: 0 },
  "All-Star": { key: "All-Star", label: "All-Star", leagueAvg: 57, bossAdj: 0, vr: 11, cpuJitter: 2, cpuDeny: 4 },
  Leggenda: { key: "Leggenda", label: "Leggenda", leagueAvg: 60, bossAdj: 3, vr: 11.5, cpuJitter: 1, cpuDeny: 7 }
};
var N_TEAMS = 4;
var POS = ["PG", "SG", "SF", "PF", "C"];
function gmLabel(slot, yourSlot) {
  if (slot === yourSlot) return USER_NAME;
  const others = [...Array(N_TEAMS).keys()].filter((s) => s !== yourSlot);
  return GM_NAMES[others.indexOf(slot) + 1];
}
var TACTIC_LABEL = {
  targetScorer: "Raddoppia la tua stella",
  frontcourt: "Domina pitturato e rimbalzi",
  ballhandler: "Soffoca il tuo unico creatore",
  spacing: "Punisce spaziatura e difesa perimetrale"
};
var COACHES = {
  balanced: {
    key: "balanced",
    label: "Bilanciato",
    desc: "Nessuna amplificazione, nessun fianco. Premia la completezza: la scelta sicura quando il roster non ha un punto di forza da spingere."
  },
  rng: {
    key: "rng",
    label: "Run & Gun",
    desc: "Spaziatura premiata, ritmo altissimo, b2b meno faticosi: ma con difesa perimetrale scarsa ti crivellano da fuori."
  },
  iso: {
    key: "iso",
    label: "Iso Offense",
    desc: "Amplifica una vera gerarchia: con una stella netta voli, senza prima opzione l\u2019attacco ristagna."
  },
  defense: {
    key: "defense",
    label: "Defense First",
    desc: "Sposta il peso sulla difesa: roster difensivi dominano, ma un roster costruito per segnare resta sprecato."
  },
  motion: {
    key: "motion",
    label: "Motion Offense",
    desc: "Gioco corale con \u22652 registi: ball-movement che esalta, al prezzo di una difesa pi\xF9 leggera."
  }
};
function getSeed(wins) {
  if (wins >= 60) return { tier: 1, label: "Top Record" };
  if (wins >= 50) return { tier: 2, label: "Playoff Contender" };
  if (wins >= 42) return { tier: 3, label: "Play-In" };
  return { tier: 0, label: "Eliminato" };
}
function generateTradeOffer(myRoster, teams, yourSlot) {
  const others = [...Array(N_TEAMS).keys()].filter((s) => s !== yourSlot);
  const fromSlot = others[Math.floor(rnd() * others.length)];
  const cpuRoster = teams[fromSlot];
  if (!cpuRoster || cpuRoster.length === 0) return null;
  const sorted = [...myRoster].sort((a, b) => b.ovr - a.ovr);
  const pool = rnd() < 0.55 ? sorted.slice(0, Math.min(3, sorted.length)) : sorted;
  const give = pool[Math.floor(rnd() * pool.length)];
  const offerPool = cpuRoster.filter((p) => Math.abs(p.ovr - give.ovr) <= 6 && !myRoster.some((r) => r.n === p.n));
  if (offerPool.length === 0) return null;
  const receive = offerPool.sort((a, b) => b.ovr - a.ovr)[Math.floor(rnd() * offerPool.length)];
  return { give, receive, gm: gmLabel(fromSlot, yourSlot), fromSlot };
}
function pickReceive(cpuRoster, give, myRoster, takenRecv, scorer, windowOvr) {
  const pool = (cpuRoster || []).filter((p) => Math.abs(p.ovr - give.ovr) <= windowOvr && !myRoster.some((r) => r.n === p.n) && !takenRecv.has(p.n));
  if (!pool.length) return null;
  if (scorer) return [...pool].sort((a, b) => scorer(b) - scorer(a))[0];
  return [...pool].sort((a, b) => b.ovr - a.ovr)[0];
}
function weaknessScorer(weak) {
  if (!weak) return null;
  if (weak.spacing) return (p) => effSp(p);
  if (weak.ballhandler) return (p) => p.a.pm;
  if (weak.frontcourt) return (p) => p.a.rb + p.a.rim;
  if (weak.targetScorer) return (p) => p.a.sc;
  return null;
}
function generateTradeOffers(myRoster, teams, yourSlot, an, n = 3) {
  const others = [...Array(N_TEAMS).keys()].filter((s) => s !== yourSlot && teams[s] && teams[s].length);
  if (!others.length) return [];
  const sorted = [...myRoster].sort((a, b) => b.ovr - a.ovr);
  const offers = [], takenGive = /* @__PURE__ */ new Set(), takenRecv = /* @__PURE__ */ new Set();
  let si = Math.floor(rnd() * others.length);
  const nextSlot = () => others[si++ % others.length];
  const tryAdd = (give, scorer, win, kind) => {
    if (!give || takenGive.has(give.n)) return;
    const slot = nextSlot();
    const recv = pickReceive(teams[slot], give, myRoster, takenRecv, scorer, win);
    if (!recv) return;
    offers.push({ give, receive: recv, gm: gmLabel(slot, yourSlot), fromSlot: slot, kind });
    takenGive.add(give.n);
    takenRecv.add(recv.n);
  };
  tryAdd(sorted.slice(0, 2)[Math.floor(rnd() * Math.min(2, sorted.length))], null, 6, "Mira alla stella");
  const bench = sorted.slice(2).filter((p) => !takenGive.has(p.n));
  tryAdd(
    (bench.length ? bench : sorted)[Math.floor(rnd() * (bench.length || sorted.length))],
    weaknessScorer(an && an.weak),
    9,
    "Tappabuchi"
  );
  const rest = sorted.filter((p) => !takenGive.has(p.n));
  tryAdd(rest[Math.floor(rnd() * rest.length)], null, 5, "Opportunit\xE0");
  return offers.slice(0, n);
}
function deniedDim(pick, userRoster, diff) {
  if (!diff || !diff.cpuDeny) return null;
  const needs = rosterNeeds(userRoster);
  if (!needs) return null;
  const fit = {
    space: clamp((effSp(pick) - 70) / 22, 0, 1),
    creator: clamp((pick.a.pm - 74) / 20, 0, 1),
    rim: clamp((pick.a.rim - 66) / 26, 0, 1),
    rb: clamp((pick.a.rb - 60) / 26, 0, 1),
    scorer: clamp((pick.a.sc - 70) / 25, 0, 1)
  };
  let bestK = null, bestV = 0;
  for (const k in needs) {
    const v = needs[k] * fit[k];
    if (v > bestV) {
      bestV = v;
      bestK = k;
    }
  }
  if (bestV < 0.45) return null;
  return { space: "spaziatura", creator: "creatore", rim: "protezione del ferro", rb: "rimbalzi", scorer: "realizzatore" }[bestK];
}
var clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
var avg = (arr, f) => arr.length ? arr.reduce((s, p) => s + f(p), 0) / arr.length : 0;
var __rngA = 0;
var __rngOn = false;
function rnd() {
  if (!__rngOn) return Math.random();
  __rngA = __rngA + 1831565813 | 0;
  let t = Math.imul(__rngA ^ __rngA >>> 15, 1 | __rngA);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
var seedRng = (seed) => {
  __rngA = seed >>> 0;
  __rngOn = true;
};
var getRngState = () => ({ a: __rngA, on: __rngOn });
var setRngState = (s) => {
  if (s) {
    __rngA = s.a >>> 0;
    __rngOn = !!s.on;
  }
};
function withIsolatedRng(seed, fn) {
  const savedA = __rngA, savedOn = __rngOn;
  __rngA = seed >>> 0;
  __rngOn = true;
  try {
    return fn();
  } finally {
    __rngA = savedA;
    __rngOn = savedOn;
  }
}
function gauss() {
  let u = 0, v = 0;
  while (u === 0) u = rnd();
  while (v === 0) v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
var slotOf = (pos) => ({ PG: 0, SG: 1, SF: 2, PF: 3, C: 4 })[pos];
function eligOf(p) {
  const s = slotOf(p.pos), set = /* @__PURE__ */ new Set([s]);
  if (s > 0) set.add(s - 1);
  if (s < 4) set.add(s + 1);
  return [...set];
}
function eraFactor(yearStr) {
  const y = parseInt(yearStr, 10);
  if (isNaN(y)) return 1;
  if (y < 1990) return 0.9;
  if (y < 2e3) return 0.94;
  if (y < 2010) return 0.97;
  return 1;
}
var effSp = (p) => p.effSp != null ? p.effSp : p.a.sp;
var PERMS5 = (() => {
  const res = [];
  const perm = (arr, m) => {
    if (!arr.length) {
      res.push(m);
      return;
    }
    for (let i = 0; i < arr.length; i++)
      perm(arr.slice(0, i).concat(arr.slice(i + 1)), m.concat(arr[i]));
  };
  perm([0, 1, 2, 3, 4], []);
  return res;
})();
var __asgCache = /* @__PURE__ */ new Map();
function bestAssign(st) {
  if (!st || st.length !== 5) return null;
  const key = st[0].pos + "|" + st[1].pos + "|" + st[2].pos + "|" + st[3].pos + "|" + st[4].pos;
  const hit = __asgCache.get(key);
  if (hit) return hit;
  let best = null;
  for (const pm of PERMS5) {
    let ok = true, disp = 0;
    for (let i = 0; i < 5; i++) {
      if (!eligOf(st[i]).includes(pm[i])) {
        ok = false;
        break;
      }
      disp += Math.abs(pm[i] - slotOf(st[i].pos));
    }
    if (ok && (!best || disp < best.disp)) best = { disp, pm };
  }
  let res;
  if (best) {
    res = { valid: true, displacement: best.disp, mapping: best.pm, violations: 0 };
  } else {
    let b2 = null;
    for (const pm of PERMS5) {
      let viol = 0, disp = 0;
      for (let i = 0; i < 5; i++) {
        if (!eligOf(st[i]).includes(pm[i])) viol++;
        disp += Math.abs(pm[i] - slotOf(st[i].pos));
      }
      if (!b2 || viol < b2.viol || viol === b2.viol && disp < b2.disp) b2 = { viol, disp, pm };
    }
    res = { valid: false, displacement: b2.disp, mapping: b2.pm, violations: b2.viol };
  }
  __asgCache.set(key, res);
  return res;
}
var COACH_CFG = {
  isoAlphaAt: 4,
  isoAlphaXtra: 0.048,
  isoNoAlphaAt: 2,
  isoNoAlphaPen: 0.048,
  rngSpaceAt: 75,
  rngSpaceXtra: 0.026,
  rngPdAt: 72,
  rngPdPen: 0.068,
  defTiltOffW: 0.365,
  defTiltDefW: 0.635,
  motPmAt: 82,
  motCreatorMin: 2,
  motCreatorBonus: 0.07,
  motDefMult: 0.05,
  balAxis: 72,
  balTopPm: 72,
  balBonus: 9e-3
};
var FIT_CFG = {
  fitMin: 0.88,
  fitMax: 1.06,
  // spacing/completezza — modello PIVOT: una squadra tipica ≈ 1.0
  spacePivot: 72,
  spaceK: 0.01,
  // ogni punto di spacing sopra/sotto il pivot → ±1.0% power
  missCreator: 0.03,
  // nessun creatore in rotazione
  rimTgt: 73,
  rimTax: 3e-3,
  // pitturato scoperto
  // E - gauntlet scalare (la divergenza vera è sui playoff)
  // v15: ribilanciamento 4 assi — spacing70 rb70 pm83 shoot<3 → distribuzione 56/54/49/21%
  spaceTgtE: 75,
  rimTgtE: 72,
  rbTgtE: 61,
  pmTgtE: 68,
  // v16-rot: ricalibrate sulla popolazione IN-GAME (12-man), 4 assi ~45%
  shootersTgt: 4,
  shootersK: 3,
  sevK: 0.7,
  secondWeakK: 0.3,
  eliteBonus: 1,
  bossLateStr: 70
};
var FOCUS_CFG = { mag: 2.5, couple: 1 };
function erf(x) {
  const s = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
var normCdf = (x) => 0.5 * (1 + erf(x / Math.SQRT2));
function bo7Prob(userP, oppP, sigma, pattern) {
  const d = (userP - oppP) * 0.55;
  const pg = pattern.map((h) => clamp(normCdf((d + (h ? 3.5 : -3.5)) / sigma), 0.01, 0.99));
  let win = 0;
  const rec = (g, uW, bW, pr) => {
    if (uW === 4) {
      win += pr;
      return;
    }
    if (bW === 4 || g >= pg.length) return;
    rec(g + 1, uW + 1, bW, pr * pg[g]);
    rec(g + 1, uW, bW + 1, pr * (1 - pg[g]));
  };
  rec(0, 0, 0, 1);
  return win;
}
function seriesSeverity(an, tactic, cfg) {
  if (tactic === "spacing") return Math.max(0, cfg.spaceTgtE - an.spS) * cfg.sevK;
  if (tactic === "frontcourt") return (Math.max(0, cfg.rimTgtE - an.rimS) + Math.max(0, cfg.rbTgtE - an.rbS)) * cfg.sevK;
  if (tactic === "ballhandler") return Math.max(0, cfg.pmTgtE - an.pmS) * cfg.sevK;
  if (tactic === "targetScorer") return an.shooters < cfg.shootersTgt ? (cfg.shootersTgt - an.shooters) * cfg.shootersK * cfg.sevK : 0;
  return 0;
}
function analyzeTeam(roster, startersIn, coaching = "balanced") {
  const cc = coaching || "balanced";
  const spaceBonusAt = cc === "rng" ? 75 : 78;
  const alphaBonusAt = cc === "iso" ? 4 : 6;
  const creatorThresh = cc === "motion" ? 74 : 78;
  const shooterPenAt = cc === "motion" ? 2 : 3;
  const scW = cc === "iso" ? 0.47 : 0.42;
  const pmW = cc === "iso" ? 0.25 : 0.3;
  const offW = cc === "defense" ? COACH_CFG.defTiltOffW : 0.5;
  const defW = cc === "defense" ? COACH_CFG.defTiltDefW : 0.5;
  const defPenCap = cc === "defense" ? 0.1 : 0.15;
  const rimPenAt = cc === "defense" ? 68 : 72;
  const ballDomMult = cc === "motion" ? 0.6 : 1;
  const sorted = [...roster].sort((a, b) => b.ovr - a.ovr);
  let st = startersIn && startersIn.length === 5 ? startersIn : sorted.slice(0, 5);
  const bench = sorted.filter((p) => !st.includes(p));
  const rot = [...st, ...bench.slice(0, 4)];
  const scS = avg(st, (p) => p.a.sc), pmS = avg(st, (p) => p.a.pm), spS = avg(st, effSp);
  const pdS = avg(st, (p) => p.a.pd), rbS = avg(st, (p) => p.a.rb);
  const rimS = st.length ? Math.max(...st.map((p) => p.a.rim)) : 0;
  const topPm = st.length ? Math.max(...st.map((p) => p.a.pm)) : 0;
  const shooters = roster.filter((p) => effSp(p) >= 73).length;
  const creators = rot.filter((p) => p.a.pm >= creatorThresh).length;
  const ballDomLoad = st.reduce((s, p) => s + Math.max(0, p.a.bd - 66), 0);
  const benchOvr = bench.length ? avg(bench.slice(0, 4), (p) => p.ovr) : 55;
  const alphaGap = sorted.length > 1 ? sorted[0].ovr - sorted[1].ovr : 0;
  const asg = bestAssign(st);
  const lineupLegal = asg ? asg.valid : false;
  const displacement = asg ? asg.displacement : 0;
  const hasPG = st.some((p) => eligOf(p).includes(0));
  const hasC = st.some((p) => eligOf(p).includes(4));
  const isoRelief = cc === "iso" && alphaGap >= alphaBonusAt ? 0.8 : 1;
  let off = scW * scS + pmW * pmS + 0.28 * spS;
  let def = 0.45 * pdS + 0.35 * rimS + 0.2 * rbS;
  if (spS >= spaceBonusAt) off *= 1.05;
  if (alphaGap >= alphaBonusAt) {
    off *= 1.02;
    def *= 1.02;
  }
  if (cc === "iso" && alphaGap >= COACH_CFG.isoAlphaAt) off *= 1 + COACH_CFG.isoAlphaXtra;
  if (cc === "rng" && spS >= COACH_CFG.rngSpaceAt) off *= 1 + COACH_CFG.rngSpaceXtra;
  if (cc === "motion" && st.filter((p) => p.a.pm >= COACH_CFG.motPmAt).length >= COACH_CFG.motCreatorMin) off *= 1 + COACH_CFG.motCreatorBonus;
  if (cc === "balanced" && spS >= COACH_CFG.balAxis && pdS >= COACH_CFG.balAxis && rimS >= COACH_CFG.balAxis && topPm >= COACH_CFG.balTopPm) {
    off *= 1 + COACH_CFG.balBonus;
    def *= 1 + COACH_CFG.balBonus;
  }
  let offPen = 0, defPen = 0;
  if (spS < 64) offPen += 0.08;
  else if (spS < 70) offPen += 0.03;
  if (topPm < 72 || !hasPG) offPen += 0.07;
  if (rimS < rimPenAt || !hasC) defPen += 0.07;
  if (pdS < 70) defPen += cc === "rng" ? 0.1 : 0.05;
  const dispPen = Math.min(0.08, displacement * 0.018);
  offPen += dispPen;
  defPen += dispPen;
  if (!lineupLegal) {
    offPen += 0.06;
    defPen += 0.06;
  }
  offPen += Math.min(0.1, ballDomLoad * 4e-3) * ballDomMult * isoRelief;
  if (creators === 0) offPen += 0.04 * isoRelief;
  if (shooters < shooterPenAt) offPen += 0.05;
  if (cc === "iso" && alphaGap < COACH_CFG.isoNoAlphaAt) offPen += COACH_CFG.isoNoAlphaPen;
  if (cc === "rng" && pdS < COACH_CFG.rngPdAt) defPen += COACH_CFG.rngPdPen;
  offPen = Math.min(0.15, offPen);
  defPen = Math.min(defPenCap, defPen);
  off *= 1 - offPen;
  def *= 1 - defPen;
  if (cc === "motion") def *= 1 - COACH_CFG.motDefMult;
  let synAdj = (spS - FIT_CFG.spacePivot) * FIT_CFG.spaceK;
  if (creators === 0) synAdj -= FIT_CFG.missCreator;
  if (rimS < FIT_CFG.rimTgt) synAdj -= (FIT_CFG.rimTgt - rimS) * FIT_CFG.rimTax;
  const fit = clamp(1 + synAdj, FIT_CFG.fitMin, FIT_CFG.fitMax);
  const chem = fit;
  const power = (off * offW + def * defW) * fit;
  const weak = {
    // v16-rot: soglie agganciate a FIT_CFG (seriesSeverity) → scout/guida sempre allineati
    spacing: spS < FIT_CFG.spaceTgtE,
    ballhandler: pmS < FIT_CFG.pmTgtE,
    frontcourt: rimS < FIT_CFG.rimTgtE || rbS < FIT_CFG.rbTgtE,
    targetScorer: shooters < FIT_CFG.shootersTgt
  };
  return {
    sorted,
    st,
    bench,
    rot,
    off,
    def,
    power,
    chem,
    scS,
    pmS,
    spS,
    pdS,
    rimS,
    rbS,
    topPm,
    shooters,
    creators,
    ballDomLoad,
    benchOvr,
    alphaGap,
    weak,
    coaching: cc,
    lineupLegal,
    displacement,
    mapping: asg ? asg.mapping : null,
    hasPG,
    hasC,
    fit,
    synAdj
  };
}
function combinations(arr, k) {
  const res = [];
  const rec = (start, combo) => {
    if (combo.length === k) {
      res.push(combo);
      return;
    }
    for (let i = start; i < arr.length; i++) rec(i + 1, combo.concat([arr[i]]));
  };
  rec(0, []);
  return res;
}
function pickImpact(roster, cand) {
  const before = rosterNeeds(roster);
  const after = rosterNeeds([...roster, cand]);
  if (!after) return null;
  const top5 = (rs) => [...rs].sort((a, b) => b.ovr - a.ovr).slice(0, 5);
  const sp = (rs) => avg(top5(rs), effSp);
  const rim = (rs) => Math.max(...top5(rs).map((p) => p.a.rim));
  const rb = (rs) => avg(top5(rs), (p) => p.a.rb);
  const creators = (rs) => rs.filter((p) => p.a.pm >= 78).length;
  const d = {
    spaz: Math.round(sp([...roster, cand]) - (roster.length ? sp(roster) : 0)),
    ferro: Math.round(rim([...roster, cand]) - (roster.length ? rim(roster) : 0)),
    rimb: Math.round(rb([...roster, cand]) - (roster.length ? rb(roster) : 0)),
    creators: creators([...roster, cand]) - creators(roster)
  };
  const LBL = { space: "spaziatura", creator: "creazione", rim: "protezione ferro", rb: "rimbalzi", scorer: "punti" };
  let why = null;
  if (before) {
    const covers = {
      space: clamp((effSp(cand) - 70) / 22, 0, 1),
      creator: clamp((cand.a.pm - 74) / 20, 0, 1),
      rim: clamp((cand.a.rim - 66) / 26, 0, 1),
      rb: clamp((cand.a.rb - 60) / 26, 0, 1),
      scorer: clamp((cand.a.sc - 70) / 25, 0, 1)
    };
    let bestK = null, bestV = 0;
    for (const k in before) {
      const v = before[k] * covers[k];
      if (v > bestV) {
        bestV = v;
        bestK = k;
      }
    }
    if (bestK && bestV > 0.12) why = LBL[bestK];
  }
  const role = effSp(cand) >= 76 ? "tiratore (apre il campo)" : cand.a.pm >= 78 ? "creatore (genera gioco)" : cand.a.rim >= 80 ? "protettore del ferro" : cand.a.rb >= 80 ? "reb. dominante" : cand.a.sc >= 84 ? "bocca da fuoco" : "rotazione";
  return { d, why, role };
}
function suggestBestStarters(roster, coaching = "balanced") {
  if (roster.length <= 5) return [...roster];
  let best = null;
  for (const combo of combinations(roster, 5)) {
    const a = analyzeTeam(roster, combo, coaching);
    const score = a.power + (a.lineupLegal ? 1e3 : 0);
    if (!best || score > best.score) best = { score, combo, power: a.power, legal: a.lineupLegal };
  }
  return best ? best.combo : roster.slice(0, 5);
}
function rosterNeeds(roster) {
  if (!roster || !roster.length) return null;
  const top = [...roster].sort((a, b) => b.ovr - a.ovr).slice(0, 5);
  const spProxy = avg(top, effSp);
  const rimProxy = Math.max(...top.map((p) => p.a.rim));
  const rbProxy = avg(top, (p) => p.a.rb);
  const bestSc = Math.max(...roster.map((p) => p.a.sc));
  const creators = roster.filter((p) => p.a.pm >= 78).length;
  return {
    space: clamp((72 - spProxy) / 12, 0, 1),
    creator: creators === 0 ? 1 : creators === 1 ? 0.5 : 0,
    rim: clamp((76 - rimProxy) / 10, 0, 1),
    rb: clamp((72 - rbProxy) / 10, 0, 1),
    scorer: clamp((86 - bestSc) / 15, 0, 1)
  };
}
function denyFit(p, needs) {
  if (!needs) return 0;
  const fit = {
    space: clamp((effSp(p) - 70) / 22, 0, 1),
    creator: clamp((p.a.pm - 74) / 20, 0, 1),
    rim: clamp((p.a.rim - 66) / 26, 0, 1),
    rb: clamp((p.a.rb - 60) / 26, 0, 1),
    scorer: clamp((p.a.sc - 70) / 25, 0, 1)
  };
  let m = 0;
  for (const k in needs) m = Math.max(m, needs[k] * fit[k]);
  return m;
}
function cpuPick(available, roster, opts = {}) {
  const J = opts.diff && opts.diff.cpuJitter != null ? opts.diff.cpuJitter : 2;
  const denyW = opts.diff && opts.diff.cpuDeny != null ? opts.diff.cpuDeny : 0;
  const needs = denyW > 0 ? rosterNeeds(opts.userRoster) : null;
  const creators = roster.filter((p) => p.a.pm >= 78).length;
  const shooters = roster.filter((p) => effSp(p) >= 73).length;
  const hasRim = roster.some((p) => p.a.rim >= 78);
  const bigs = roster.filter((p) => slotOf(p.pos) >= 3).length;
  const guards = roster.filter((p) => slotOf(p.pos) <= 1).length;
  let best = null, bestScore = -1;
  for (const p of available) {
    let s = p.ovr + (rnd() * 2 * J - J);
    if (creators === 0 && p.a.pm >= 78) s += 7;
    if (shooters < 2 && effSp(p) >= 73) s += 5;
    if (!hasRim && p.a.rim >= 78) s += 6;
    if (bigs === 0 && slotOf(p.pos) >= 3) s += 5;
    if (guards === 0 && slotOf(p.pos) <= 1) s += 4;
    const same = roster.filter((r) => r.pos === p.pos).length;
    if (same >= 3) s -= 6;
    if (needs) s += denyFit(p, needs) * denyW;
    if (s > bestScore) {
      bestScore = s;
      best = p;
    }
  }
  return best;
}
function simulateSeason(an, diff, coaching = "balanced") {
  const games = [];
  let fatigue = 0, wins = 0, losses = 0, streak = 0, injuryDebuff = 0;
  const injuries = [], events = [];
  const benchFactor = clamp((an.benchOvr - 55) / 60, 0, 0.6);
  const b2bSpike = coaching === "rng" ? 3.5 : 5;
  for (let g = 0; g < 82; g++) {
    const b2b = rnd() < 0.21;
    const home = g % 2 === 0;
    fatigue = b2b ? Math.min(10, fatigue + b2bSpike) : Math.max(0, fatigue - 3);
    const fatiguePenalty = b2b ? clamp((fatigue - 4) * (0.3 - benchFactor * 0.15), 0, 2.5) : 0;
    for (let i = injuries.length - 1; i >= 0; i--) {
      if (--injuries[i].gamesLeft <= 0) {
        injuryDebuff -= injuries[i].debuff;
        events.push({ g, type: "return", name: injuries[i].name });
        injuries.splice(i, 1);
      }
    }
    const injRisk = an.rot.reduce((s, p) => s + Math.max(0, 82 - p.a.dur), 0) * 7e-5;
    if (rnd() < injRisk && injuries.length < 2) {
      const pool = an.rot.filter((p) => !injuries.find((x) => x.name === p.n));
      const v = pool[Math.floor(rnd() * pool.length)];
      if (v) {
        const out = 3 + Math.floor(rnd() * 10), deb = (v.ovr - 55) * 0.22;
        injuries.push({ name: v.n, gamesLeft: out, debuff: deb });
        injuryDebuff += deb;
        events.push({ g, type: "injury", name: v.n, out });
      }
    }
    const oppP = diff.leagueAvg + gauss() * 6;
    const m = (an.power - injuryDebuff - oppP) * 0.55 + (home ? 3.5 : -3.5) - fatiguePenalty + gauss() * diff.vr;
    const win = m > 0;
    let our = Math.round(104 + clamp(m, -34, 34) / 2 + gauss() * 4);
    let opp = our - Math.round(m);
    if (our === opp) {
      if (win) opp -= 1;
      else our -= 1;
    }
    if (win) {
      wins++;
      streak = streak >= 0 ? streak + 1 : 1;
    } else {
      losses++;
      streak = streak <= 0 ? streak - 1 : -1;
    }
    if (streak === 8) events.push({ g, type: "hot" });
    if (streak === -6) events.push({ g, type: "cold" });
    games.push({ g: g + 1, our: clamp(our, 78, 150), opp: clamp(opp, 78, 150), win, cumW: wins, diff: our - opp, home });
  }
  const cuts = [0, 20, 41, 62, 82], blocks = [];
  for (let b = 0; b < 4; b++) {
    const slice = games.slice(cuts[b], cuts[b + 1]);
    const w = slice.filter((x) => x.win).length;
    const cumW = slice[slice.length - 1].cumW;
    blocks.push({
      idx: b + 1,
      w,
      l: slice.length - w,
      cumW,
      cumL: cuts[b + 1] - cumW,
      span: [cuts[b] + 1, cuts[b + 1]],
      events: events.filter((e) => e.g >= cuts[b] && e.g < cuts[b + 1])
    });
  }
  const tf = 0.9 + wins / 82 * 0.25;
  const seasonForm = {};
  [...an.st, ...an.bench].forEach((p) => {
    seasonForm[p.n] = clamp(1 + gauss() * 0.06, 0.82, 1.18);
  });
  const mk = (p, role) => {
    const rf = role === "S" ? 1 : role === "B" ? 0.72 : 0.42;
    const form = seasonForm[p.n] ?? 1;
    const n = (x) => Math.max(0, +(x * rf * tf * form * (0.97 + rnd() * 0.06)).toFixed(1));
    const tp = clamp(0.3 + (effSp(p) - 50) * 16e-4, 0.26, 0.45);
    const mins = role === "S" ? 33 : role === "B" ? 20 : 9;
    return {
      name: p.n,
      pos: p.pos,
      role,
      min: mins,
      pts: n(p.pts),
      reb: n(p.reb),
      ast: n(p.ast),
      tp: Math.round(tp * 1e3) / 10,
      stl: Math.max(0.2, +(0.4 + (p.a.pd - 50) * 0.012).toFixed(1)),
      blk: Math.max(0.1, +(0.2 + (p.a.rim - 50) * 0.02).toFixed(1)),
      ovr: p.ovr,
      form,
      a: p.a
    };
  };
  const box = [
    ...an.st.map((p) => mk(p, "S")),
    ...an.bench.slice(0, 4).map((p) => mk(p, "B")),
    ...an.bench.slice(4).map((p) => mk(p, "D"))
  ];
  const mvpScore = (b) => b.pts + b.ast * 1.3 + b.reb * 0.6 + b.ovr * 0.4;
  const allScore = (b) => b.pts + b.ast * 1.2 + b.reb * 0.7 + b.ovr * 0.3;
  const defScore = (b) => b.a.pd + b.a.rim * 1.1 + b.a.rb * 0.5;
  const starters = box.filter((b) => b.role === "S");
  const benchOnly = box.filter((b) => b.role !== "S");
  const awards = {
    mvp: [...starters].sort((a, b) => mvpScore(b) - mvpScore(a))[0],
    dpoy: [...box].slice(0, 9).sort((a, b) => defScore(b) - defScore(a))[0],
    smoy: [...benchOnly].sort((a, b) => b.pts - a.pts)[0],
    allD: [...box].sort((a, b) => allScore(b) - allScore(a)).slice(0, 5)
  };
  const mvp = an.st.reduce((best, p) => p.ovr * 0.6 + p.a.bd * 0.4 > best.ovr * 0.6 + best.a.bd * 0.4 ? p : best, an.st[0]);
  const homeGames = games.filter((g) => g.home), awayGames = games.filter((g) => !g.home);
  let bestW = 0, bestL = 0, cur = 0;
  for (const g of games) {
    if (g.win) {
      cur = cur >= 0 ? cur + 1 : 1;
      if (cur > bestW) bestW = cur;
    } else {
      cur = cur <= 0 ? cur - 1 : -1;
      if (-cur > bestL) bestL = -cur;
    }
  }
  const teamStats = {
    homeRec: [homeGames.filter((g) => g.win).length, homeGames.filter((g) => !g.win).length],
    awayRec: [awayGames.filter((g) => g.win).length, awayGames.filter((g) => !g.win).length],
    ppg: +(games.reduce((s, g) => s + g.our, 0) / 82).toFixed(1),
    oppg: +(games.reduce((s, g) => s + g.opp, 0) / 82).toFixed(1),
    bestStreak: bestW,
    worstStreak: bestL,
    margin: +(games.reduce((s, g) => s + g.diff, 0) / 82).toFixed(1)
  };
  return { games, wins, losses, blocks, events, box, awards, mvp, teamStats };
}
function simulateSeries(an, boss, diff, opts = {}) {
  let userP = an.power;
  let tacticHit = false;
  let sev = seriesSeverity(an, boss.tactic, FIT_CFG);
  if (opts.focus && opts.focus.counter === boss.tactic && sev > 0) sev = Math.max(0, sev - FOCUS_CFG.mag);
  if (sev > 0) {
    userP -= sev;
    tacticHit = true;
  } else {
    userP += FIT_CFG.eliteBonus;
  }
  const skipSecond = opts.noSecond && diff.key !== "Leggenda";
  if (boss.str >= FIT_CFG.bossLateStr && !skipSecond) {
    let other = 0;
    for (const t of ["spacing", "frontcourt", "ballhandler", "targetScorer"]) {
      if (t === boss.tactic) continue;
      other = Math.max(other, seriesSeverity(an, t, FIT_CFG));
    }
    userP -= other * FIT_CFG.secondWeakK;
  }
  if (opts.focus && opts.focus.open) userP -= FOCUS_CFG.couple;
  const bStr = boss.str + diff.bossAdj;
  const log = [], homePattern = [true, true, false, false, true, false, true];
  const winProb = bo7Prob(userP, bStr, diff.vr - 0.5, homePattern);
  let uW = 0, bW = 0, g = 0;
  while (uW < 4 && bW < 4) {
    const home = homePattern[g] ?? false;
    const m = (userP - bStr) * 0.55 + (home ? 3.5 : -3.5) + gauss() * (diff.vr - 0.5);
    const win = m > 0;
    let our = Math.round(102 + clamp(m, -30, 30) / 2 + gauss() * 4);
    let opp = our - Math.round(m);
    if (our === opp) {
      if (win) opp -= 1;
      else our -= 1;
    }
    if (win) uW++;
    else bW++;
    log.push({ g: g + 1, our: clamp(our, 80, 140), opp: clamp(opp, 80, 140), win, home });
    g++;
  }
  return { log, uW, bW, won: uW === 4, tacticHit, games: g, winProb };
}
var LEAGUE_CFG = { kU: 0, kG: 0.7 };
function worstSeverity(an) {
  let sev = 0, tactic = null;
  for (const t of ["spacing", "frontcourt", "ballhandler", "targetScorer"]) {
    const s = seriesSeverity(an, t, FIT_CFG);
    if (s > sev) {
      sev = s;
      tactic = t;
    }
  }
  return { sev, tactic };
}
function simulateGmSeries(an, rival, diff, userHome, roundLabel) {
  const flaw = worstSeverity(rival.an);
  const gmP = rival.an.power - flaw.sev * LEAGUE_CFG.kG;
  const userP = an.power;
  const boss = {
    round: roundLabel,
    team: `${gmEmoji(rival.label)}${rival.label}`,
    year: "",
    str: Math.round(gmP),
    tactic: "gm",
    desc: flaw.sev > 0 ? `Il tuo staff ha preparato la serie sulla sua falla: ${TACTIC_LABEL[flaw.tactic].toLowerCase()}. Lui non ha un piano gara: \xE8 un GM, non un coach leggendario.` : `Roster senza falle evidenti: si vince sul talento e sul fattore campo.`
  };
  const log = [], homePattern = userHome ? [true, true, false, false, true, false, true] : [false, false, true, true, false, true, false];
  const winProb = bo7Prob(userP, gmP, diff.vr - 0.5, homePattern);
  let uW = 0, bW = 0, g = 0;
  while (uW < 4 && bW < 4) {
    const home = homePattern[g] ?? false;
    const m = (userP - gmP) * 0.55 + (home ? 3.5 : -3.5) + gauss() * (diff.vr - 0.5);
    const win = m > 0;
    let our = Math.round(102 + clamp(m, -30, 30) / 2 + gauss() * 4);
    let opp = our - Math.round(m);
    if (our === opp) {
      if (win) opp -= 1;
      else our -= 1;
    }
    if (win) uW++;
    else bW++;
    log.push({ g: g + 1, our: clamp(our, 80, 140), opp: clamp(opp, 80, 140), win, home });
    g++;
  }
  return {
    boss,
    log,
    uW,
    bW,
    won: uW === 4,
    tacticHit: false,
    games: g,
    winProb,
    youExploited: flaw.sev > 0,
    gmTactic: flaw.tactic
  };
}
function simGmVsGm(a, b, diff) {
  const pA = a.an.power;
  const pB = b.an.power;
  let aW = 0, bW = 0, g = 0;
  const homePattern = [true, true, false, false, true, false, true];
  while (aW < 4 && bW < 4) {
    const home = homePattern[g] ?? false;
    const m = (pA - pB) * 0.55 + (home ? 3.5 : -3.5) + gauss() * (diff.vr - 0.5);
    if (m > 0) aW++;
    else bW++;
    g++;
  }
  const aWins = aW === 4;
  return { winner: aWins ? a : b, loser: aWins ? b : a, wW: 4, lW: aWins ? bW : aW };
}
var _SN = (n) => String(n).split(" ").slice(-1)[0];
var _ri = (n) => Math.floor(rnd() * n);
var _pick = (arr) => arr[_ri(arr.length)];
var _top = (st, f) => st.reduce((b, p) => f(p) > f(b) ? p : b, st[0]);
function _drivers(st) {
  return {
    shooter: _top(st, effSp),
    creator: _top(st, (p) => p.a.pm),
    rim: _top(st, (p) => p.a.rim),
    reb: _top(st, (p) => p.a.rb),
    scorer: _top(st, (p) => p.a.sc),
    alpha: _top(st, (p) => p.ovr)
  };
}
function _arc(M, ot) {
  if (ot) {
    const a = 1 + _ri(3);
    return [-a, a - 1, -(a - 2), 0, M];
  }
  if (M >= 14) {
    const q1 = 2 + _ri(4), q2 = q1 + 3 + _ri(5);
    return [q1, q2, Math.round(M * 0.8), M];
  }
  return [-(2 + _ri(4)), 3 + _ri(5), -(1 + _ri(3)), M];
}
function _quarters(W, L, arc) {
  const n = arc.length, grand = W + L, basePace = grand / n;
  const pace = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const p = Math.round(basePace + (rnd() - 0.5) * 10);
    pace.push(p);
    acc += p;
  }
  pace[n - 1] += grand - acc;
  const qa = [], qb = [];
  let prev = 0, sA = 0, sB = 0;
  for (let i = 0; i < n; i++) {
    const delta = arc[i] - prev;
    prev = arc[i];
    const a = Math.round((pace[i] + delta) / 2), b = pace[i] - a;
    qa.push(a);
    qb.push(b);
    sA += a;
    sB += b;
  }
  qa[n - 1] += W - sA;
  qb[n - 1] += L - sB;
  return { qa, qb };
}
var _QLBL = ["1\xB0 quarto", "2\xB0 quarto", "3\xB0 quarto", "4\xB0 quarto", "Overtime"];
var _BANK = {
  open: ["Palla a due.", "Si comincia.", "Via alla contesa.", "Prime battute, squadre che si studiano."],
  ot: ["Si va all'overtime, tutto da rifare.", "Supplementare: 5 minuti per il titolo.", "Overtime, nervi saldi."],
  even: ["Punto a punto, nessuno scappa.", "Equilibrio totale.", "Si procede a braccetto.", "Gara bloccata sull'inerzia."],
  leadS: ["{L} mette il naso avanti.", "{L} avanti di un possesso.", "{L} trova un piccolo margine."],
  leadB: ["{L} prova la fuga, +{D}.", "{L} allunga: +{D} e palazzetto in piedi.", "{L} scava il solco, +{D}."],
  off: ["{shooter} infila da tre, il campo si apre.", "{creator} smista a ripetizione, canestri facili.", "{scorer} attacca dal palleggio e non sbaglia.", "{alpha} si prende la scena, quarto da protagonista."],
  def: ["{rim} mura l'area, si segna col contagocce.", "{reb} comanda i tabelloni, niente secondi tiri.", "Difesa che stringe le maglie, attacco a secco.", "{rim} cambia tre tiri, l'attacco si innervosisce."],
  mid: ["Ritmo regolare, si gioca a viso aperto.", "Botta e risposta dall'arco e in transizione.", "Possessi lunghi, partita a scacchi."],
  counter: ["Ma {o} risponde subito.", "Replica immediata di {o}.", "{o} non resta a guardare e accorcia.", "{o} tiene il contatto."],
  sorpasso: ["Sorpasso {L}!", "Si gira la gara: avanti {L}.", "Controsorpasso e timeout chiamato."],
  clutch: ["DAGGER di {shooter}! Colpo che gela tutti.", "{alpha} si carica la squadra nel finale.", "{rim} cattura il rimbalzo decisivo, fallo sistematico.", "{scorer} dalla lunetta chiude i conti."]
};
var _fill = (tpl, m) => tpl.replace(/\{(\w+)\}/g, (_, k) => m[k] != null ? m[k] : "");
function _pu(key, used, m) {
  const cand = _BANK[key].map((t) => _fill(t, m)).filter((s2) => !used.has(s2));
  const s = cand.length ? cand[_ri(cand.length)] : _fill(_pick(_BANK[key]), m);
  used.add(s);
  return s;
}
function _quarterLines(ctx) {
  const { i, qw, ql, leadPrev, leadNow, avgPace, TW, TL, isLast, isOT, used } = ctx;
  const out = [], pace = qw + ql;
  const leader = leadNow >= 0 ? TW : TL, lead = Math.abs(leadNow);
  const ranT = qw > ql ? TW : TL, oppT = qw > ql ? TL : TW;
  const md = (t) => ({ shooter: _SN(t.dr.shooter.n), creator: _SN(t.dr.creator.n), scorer: _SN(t.dr.scorer.n), alpha: _SN(t.dr.alpha.n), rim: _SN(t.dr.rim.n), reb: _SN(t.dr.reb.n) });
  if (i === 0) out.push(_pu("open", used, {}));
  else if (isOT) out.push(_pu("ot", used, {}));
  if (lead <= 2) out.push(_pu("even", used, {}));
  else if (lead >= 9) out.push(_pu("leadB", used, { L: leader.name, D: lead }));
  else out.push(_pu("leadS", used, { L: leader.name }));
  if (pace >= avgPace + 3) out.push(_pu("off", used, md(ranT)));
  else if (pace <= avgPace - 3) out.push(_pu("def", used, md(ranT)));
  else out.push(_pu("mid", used, {}));
  out.push(_pu("counter", used, { o: oppT.name }));
  if (Math.abs(qw - ql) >= 7) out.push(`PARZIALE ${Math.max(qw, ql)}-${Math.min(qw, ql)} ${ranT.name}.`);
  const sorpasso = leadPrev < 0 && leadNow > 0 || leadPrev > 0 && leadNow < 0;
  if (sorpasso) out.push(_pu("sorpasso", used, { L: (leadNow >= 0 ? TW : TL).name }));
  if (isLast || isOT) out.push(_pu("clutch", used, md(TW)));
  return out;
}
function narrateGame(TW, TL, gameNo, marginPts, ot) {
  const loser = 90 + _ri(16), winner = loser + marginPts;
  const arc = _arc(marginPts, ot);
  const { qa, qb } = _quarters(winner, loser, arc);
  const avgPace = (winner + loser) / arc.length;
  const used = /* @__PURE__ */ new Set();
  const quarters = [], lines = [];
  let leadPrev = 0;
  for (let i = 0; i < arc.length; i++) {
    const leadNow = arc[i];
    const isLast = i === arc.length - 1, isOT = arc.length === 5 && i === 4;
    quarters.push({ lbl: _QLBL[i], w: qa[i], l: qb[i], lead: leadNow });
    lines.push({
      lbl: _QLBL[i],
      ev: _quarterLines({ i, qw: qa[i], ql: qb[i], leadPrev, leadNow, avgPace, TW, TL, isLast, isOT, used }),
      score: `${TW.name} ${qa.slice(0, i + 1).reduce((s, x) => s + x, 0)}\u2013${qb.slice(0, i + 1).reduce((s, x) => s + x, 0)} ${TL.name}`
    });
    leadPrev = leadNow;
  }
  return { no: gameNo, win: TW.name, ot, total: { w: winner, l: loser }, quarters, lines };
}
function _box(team, avgPts) {
  const st = team.an.st, sumSc = st.reduce((s, p) => s + p.a.sc, 0);
  const sumRb = st.reduce((s, p) => s + p.a.rb, 0), sumPm = st.reduce((s, p) => s + p.a.pm, 0);
  return st.map((p) => ({
    name: p.n,
    pos: p.pos,
    pt: Math.round(avgPts * p.a.sc / sumSc * 10) / 10,
    rb: Math.round(44 * p.a.rb / sumRb * 10) / 10,
    ast: Math.round(23 * p.a.pm / sumPm * 10) / 10,
    tpg: effSp(p) >= 74 ? Math.round((effSp(p) - 60) / 9 * 10) / 10 : 0,
    blk: p.a.rim >= 78 ? Math.round((p.a.rim - 68) / 8 * 10) / 10 : 0
  }));
}
function narrateSeries(teamA, teamB, diff, seed, opts = {}) {
  const neutral = opts.neutral !== false;
  const pA = teamA.an.power, pB = teamB.an.power, sigma = diff.vr - 0.5;
  const home = [true, true, false, false, true, false, true];
  const oc = withIsolatedRng(seed >>> 0 || 1, () => {
    let aW = 0, bW = 0, g = 0;
    const res = [];
    while (aW < 4 && bW < 4) {
      const m = (pA - pB) * 0.55 + (neutral ? 0 : home[g] ? 3.5 : -3.5) + gauss() * sigma;
      const aWins = m > 0;
      res.push({ aWins, absM: Math.abs(m) });
      if (aWins) aW++;
      else bW++;
      g++;
    }
    return { res, aChamp: aW === 4, aW, bW };
  });
  return withIsolatedRng((seed >>> 0 ^ 2654435769) >>> 0 || 7, () => {
    const A = { name: teamA.name, an: teamA.an, dr: _drivers(teamA.an.st) };
    const B = { name: teamB.name, an: teamB.an, dr: _drivers(teamB.an.st) };
    const games = [];
    let totA = 0, totB = 0;
    oc.res.forEach((o, g) => {
      let marginPts = clamp(Math.round(o.absM * 0.6) + 2, 2, 26);
      const ot = marginPts <= 3;
      if (ot) marginPts = 2 + _ri(4);
      const TW = o.aWins ? A : B, TL = o.aWins ? B : A;
      const game = narrateGame(TW, TL, g + 1, marginPts, ot);
      games.push(game);
      if (o.aWins) {
        totA += game.total.w;
        totB += game.total.l;
      } else {
        totB += game.total.w;
        totA += game.total.l;
      }
    });
    const nG = games.length;
    const box = { [A.name]: _box(A, Math.round(totA / nG)), [B.name]: _box(B, Math.round(totB / nG)) };
    const champName = oc.aChamp ? A.name : B.name;
    const champBox = box[champName];
    const mvp = champBox.reduce((b, p) => p.pt + p.rb * 0.4 + p.ast * 0.7 > b.pt + b.rb * 0.4 + b.ast * 0.7 ? p : b, champBox[0]);
    return {
      winner: champName,
      seriesScore: oc.aChamp ? [oc.aW, oc.bW] : [oc.bW, oc.aW],
      games,
      box,
      mvp: { name: mvp.name, line: `${mvp.pt} pt \xB7 ${mvp.rb} rb \xB7 ${mvp.ast} ast` }
    };
  });
}
function computeRivalAnalyses(draft, diff) {
  const out = {};
  for (let slot = 0; slot < N_TEAMS; slot++) {
    if (slot === draft.yourSlot) continue;
    const rs = draft.teams[slot] || [];
    if (rs.length === 0) continue;
    let bestCoach = "balanced", bestStart = null, bestPow = -Infinity;
    for (const c of ["balanced", "rng", "iso", "defense", "motion"]) {
      const sTmp = suggestBestStarters(rs, c);
      const pw = analyzeTeam(rs, sTmp, c).power;
      if (pw > bestPow) {
        bestPow = pw;
        bestCoach = c;
        bestStart = sTmp;
      }
    }
    const label = gmLabel(slot, draft.yourSlot);
    out[label] = { label, an: analyzeTeam(rs, bestStart, bestCoach), coaching: bestCoach };
  }
  return out;
}
var LEGENDS_POOL = [
  // spacing
  {
    team: "Golden State Warriors",
    year: "2016-17",
    str: 73,
    tactic: "spacing",
    desc: "Death lineup. Spaziatura mortale: senza tiro e difesa perimetrale, ti seppelliscono da tre."
  },
  {
    team: "Miami Heat",
    year: "2012-13",
    str: 71,
    tactic: "spacing",
    desc: "Small-ball totale attorno a un fuoriclasse: aprono il campo e ti annegano da fuori."
  },
  // ballhandler
  {
    team: "Chicago Bulls",
    year: "1995-96",
    str: 70,
    tactic: "ballhandler",
    desc: "72-10. Raddoppiano il tuo unico creatore e mandano in tilt l'attacco se manca un playmaker secondario."
  },
  {
    team: "Phoenix Suns",
    year: "2004-05",
    str: 72,
    tactic: "ballhandler",
    desc: "Seven seconds or less. Ritmo forsennato: senza un secondo regista, perdi il filo del gioco."
  },
  // frontcourt
  {
    team: "Boston Celtics",
    year: "1985-86",
    str: 72,
    tactic: "frontcourt",
    desc: "Front court leggendario (Bird-McHale-Parish). Puniscono ogni debolezza a rimbalzo e nel pitturato."
  },
  {
    team: "San Antonio Spurs",
    year: "2004-05",
    str: 71,
    tactic: "frontcourt",
    desc: "Difesa interna granitica attorno a Duncan: ti tolgono il pitturato e il secondo tiro."
  },
  // targetScorer
  {
    team: "Detroit Pistons",
    year: "1988-89",
    str: 70,
    tactic: "targetScorer",
    desc: "Bad Boys. Difesa di squadra spietata: soffocano la tua prima opzione e ti costringono a vincere con i comprimari."
  },
  {
    team: "Detroit Pistons",
    year: "2003-04",
    str: 72,
    tactic: "targetScorer",
    desc: "Cinque titolari, nessuna stella unica. Ti negano il go-to scorer e ti sfidano a segnare con tutti."
  }
];
function drawBossPair(seed) {
  return withIsolatedRng(seed >>> 0 || 1, () => {
    const shuffled = [...LEGENDS_POOL].sort(() => rnd() - 0.5);
    const first = shuffled[0];
    const second = shuffled.find((b) => b.tactic !== first.tactic) || shuffled[1];
    const pair = [first, second].sort((a, b) => a.str - b.str);
    return [
      { ...pair[0], round: "Semifinale Leggende" },
      { ...pair[1], round: "Finale Assoluta" }
    ];
  });
}
var LEGENDS_T = [
  {
    team: "Chicago Bulls",
    year: "1995-96",
    str: 70,
    tactic: "ballhandler",
    round: "Semifinale Leggende",
    desc: "Raddoppiano il tuo unico creatore e mandano in tilt l'attacco se manca un playmaker secondario."
  },
  {
    team: "Golden State Warriors",
    year: "2016-17",
    str: 73,
    tactic: "spacing",
    round: "Finale Assoluta",
    desc: "Spaziatura mortale: senza tiro e difesa perimetrale, ti seppelliscono da tre."
  }
];
var MULTI_CFG = {
  keepers: 2,
  // protetti per squadra (tu + ogni GM)
  declineByAge: [0, 3, 5, 8],
  // OVR persi alla 1ª/2ª/3ª+ stagione consecutiva tenuta (cap 8)
  attrFloor: 28,
  // un attributo non scende sotto questo
  freshAnnate: 3,
  // annate fresche iniettate nel pool ogni stagione (oltre ai rilasciati)
  lotteryExp: 1.5,
  // peso della lottery: 1=lineare(reverse), alto=quasi-deterministico
  bossRamp: 0.75,
  // +str Leggende per stagione (assorbe il plateau di potenza + sviluppo giovani)
  bossRampCap: 6.5,
  // tetto della rampa
  // v18 — sviluppo giovani: i keeper a basso OVR non declinano ma POSSONO crescere (scommessa).
  peakOvr: 85,
  // ≥ → veterano al picco: declina
  prospectOvr: 80,
  // ≤ → prospetto: può crescere
  growthCap: 88,
  // un prospetto non supera questo OVR per crescita interna
  bustP: 0.32,
  // prob. che un prospetto NON sbocci (slot sprecato) → varianza
  breakoutP: 0.3,
  // prob. di "breakout" (crescita grande)
  growthBig: [0, 5, 6, 5],
  // crescita OVR breakout per stagione consecutiva (cap 3+)
  growthMod: [0, 2, 2, 2]
  // crescita modesta (fascia centrale)
};
var declineAmt = (age) => MULTI_CFG.declineByAge[Math.min(age, 3)];
function declineStep(p, newAge) {
  const drop = declineAmt(newAge);
  const newOvr = Math.max(40, p.ovr - drop);
  const f = p.ovr > 0 ? newOvr / p.ovr : 1;
  const a = {};
  for (const k in p.a) a[k] = Math.max(MULTI_CFG.attrFloor, Math.round(p.a[k] * f));
  return {
    ...p,
    ovr: newOvr,
    a,
    keeperAge: newAge,
    effSp: p.effSp != null ? Math.max(MULTI_CFG.attrFloor, Math.round(p.effSp * f)) : void 0,
    _orig: p._orig || { ovr: p.ovr, a: { ...p.a }, effSp: p.effSp }
  };
}
function restoreOrig(p) {
  if (!p._orig) {
    const { keeperAge: keeperAge2, traj: traj2, ...rest2 } = p;
    return rest2;
  }
  const { _orig, keeperAge, traj, ...rest } = p;
  return { ...rest, ovr: _orig.ovr, a: { ..._orig.a }, effSp: _orig.effSp };
}
function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function playerRoll(seed, seasonNo, name) {
  return withIsolatedRng((seed >>> 0 ^ Math.imul(seasonNo, 2654435761) ^ hashStr(name)) >>> 0, () => rnd());
}
function isProspect(p) {
  return p.ovr <= MULTI_CFG.prospectOvr && p.ovr < MULTI_CFG.growthCap;
}
function agePlayer(p, newAge, roll) {
  if (p.ovr >= MULTI_CFG.peakOvr || !isProspect(p)) {
    return { ...declineStep(p, newAge), traj: "decline" };
  }
  const room = MULTI_CFG.growthCap - p.ovr;
  if (room <= 0) return { ...declineStep(p, newAge), traj: "decline" };
  const idx = Math.min(newAge, 3);
  let gain, traj;
  if (roll < MULTI_CFG.bustP) {
    gain = 0;
    traj = "bust";
  } else if (roll >= 1 - MULTI_CFG.breakoutP) {
    gain = MULTI_CFG.growthBig[idx];
    traj = "breakout";
  } else {
    gain = MULTI_CFG.growthMod[idx];
    traj = "growth";
  }
  gain = Math.min(gain, room);
  if (gain <= 0) return { ...p, keeperAge: newAge, traj, _orig: p._orig || { ovr: p.ovr, a: { ...p.a }, effSp: p.effSp } };
  const newOvr = p.ovr + gain;
  const f = p.ovr > 0 ? newOvr / p.ovr : 1;
  const a = {};
  for (const k in p.a) a[k] = Math.min(99, Math.round(p.a[k] * f));
  return {
    ...p,
    ovr: newOvr,
    a,
    keeperAge: newAge,
    traj,
    effSp: p.effSp != null ? Math.min(99, Math.round(p.effSp * f)) : void 0,
    _orig: p._orig || { ovr: p.ovr, a: { ...p.a }, effSp: p.effSp }
  };
}
function gmKeepers(roster, n = MULTI_CFG.keepers) {
  return [...roster].sort((a, b) => b.ovr - a.ovr).slice(0, n);
}
function weightedDraftOrder(rankedSlots) {
  const arr = rankedSlots.map((slot, rank) => ({ slot, w: Math.pow(rank + 1, MULTI_CFG.lotteryExp) }));
  const order = [];
  while (arr.length) {
    const tot = arr.reduce((s, x) => s + x.w, 0);
    let r = rnd() * tot, i = 0;
    for (; i < arr.length; i++) {
      r -= arr[i].w;
      if (r <= 0) break;
    }
    i = Math.min(i, arr.length - 1);
    order.push(arr[i].slot);
    arr.splice(i, 1);
  }
  return order;
}
function buildKeeperPool(lastTeams, protectedByTeam, freshAnnate) {
  const pool = [], seen = /* @__PURE__ */ new Set();
  for (const slot in protectedByTeam) (protectedByTeam[slot] || []).forEach((p) => seen.add(p.n));
  const add = (p) => {
    if (!seen.has(p.n)) {
      seen.add(p.n);
      pool.push(p);
    }
  };
  lastTeams.forEach((roster, slot) => {
    const prot = new Set((protectedByTeam[slot] || []).map((p) => p.n));
    roster.forEach((p) => {
      if (!prot.has(p.n)) add(restoreOrig(p));
    });
  });
  freshAnnate.forEach((fr) => fr.players.forEach((p) => add({ ...p, srcTeam: fr.team, srcYear: fr.year, effSp: Math.round(p.a.sp * eraFactor(fr.year)) })));
  return pool;
}
function slatePoolDraft(pool, keepersByTeam, draftOrder, diff, yourSlot, userPickFn) {
  const teams = Array.from({ length: N_TEAMS }, (_, s) => [...keepersByTeam[s] || []]);
  const rounds = 12 - MULTI_CFG.keepers;
  const shuf = [...pool];
  for (let i = shuf.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [shuf[i], shuf[j]] = [shuf[j], shuf[i]];
  }
  const slateSize = Math.ceil(shuf.length / rounds);
  const slates = Array.from({ length: rounds }, () => []);
  for (let i = 0; i < shuf.length; i++) slates[i % rounds].push(shuf[i]);
  for (let r = 0; r < rounds; r++) {
    let avail = slates[r] || [];
    const order = r % 2 === 0 ? draftOrder : [...draftOrder].reverse();
    for (const slot of order) {
      if (teams[slot].length >= 12) continue;
      const cands = avail.filter((p) => !teams[slot].some((rp) => rp.n === p.n));
      if (!cands.length) continue;
      const pick = slot === yourSlot && userPickFn ? userPickFn(cands, teams[slot]) : cpuPick(cands, teams[slot], { diff, userRoster: teams[yourSlot] });
      if (pick) {
        teams[slot].push(pick);
        avail = avail.filter((p) => p !== pick);
      }
    }
  }
  const used = new Set(teams.flat().map((p) => p.n));
  let leftover = shuf.filter((p) => !used.has(p.n));
  for (let slot = 0; slot < N_TEAMS; slot++) {
    while (teams[slot].length < 12 && leftover.length) {
      const cands = leftover.filter((p) => !teams[slot].some((rp) => rp.n === p.n));
      if (!cands.length) break;
      const pick = cpuPick(cands, teams[slot], { diff, userRoster: teams[yourSlot] });
      if (!pick) break;
      teams[slot].push(pick);
      leftover = leftover.filter((p) => p !== pick);
    }
  }
  return { teams, slates, slateSize, rounds };
}
function computeStandings(draft, userSeason, diff, seed) {
  const ys = draft.yourSlot;
  const table = [{ label: USER_NAME, isUser: true, wins: userSeason.wins, losses: userSeason.losses }];
  withIsolatedRng((seed ^ 2654435769) >>> 0, () => {
    for (let slot = 0; slot < N_TEAMS; slot++) {
      if (slot === ys) continue;
      const rs = draft.teams[slot] || [];
      if (rs.length === 0) continue;
      let bestCoach = "balanced", bestStart = null, bestPow = -Infinity;
      for (const c of ["balanced", "rng", "iso", "defense", "motion"]) {
        const sTmp = suggestBestStarters(rs, c);
        const pw = analyzeTeam(rs, sTmp, c).power;
        if (pw > bestPow) {
          bestPow = pw;
          bestCoach = c;
          bestStart = sTmp;
        }
      }
      const rStart = bestStart;
      const rAn = analyzeTeam(rs, rStart, bestCoach);
      const rSeason = simulateSeason(rAn, diff, bestCoach);
      table.push({
        label: gmLabel(slot, ys),
        isUser: false,
        wins: rSeason.wins,
        losses: rSeason.losses,
        an: rAn,
        coaching: bestCoach
      });
    }
  });
  return table.sort((a, b) => b.wins - a.wins);
}
function seasonLegacy(season, playoffs, leaguePo) {
  let pts = Math.round(season.wins / 5);
  if (leaguePo) {
    if (leaguePo.champion) pts += 10;
    else if (leaguePo.bye || leaguePo.userSeries && leaguePo.userSeries.length > 1) pts += 5;
    else pts += 2;
  }
  if (playoffs) {
    pts += (playoffs.reached || 0) * 5;
    if (playoffs.champion) pts += 15;
  }
  return pts;
}
var MILESTONES = [3, 5, 10];
function dynastyGrade(season, playoffs, leaguePo) {
  const leaguePts = leaguePo ? leaguePo.champion ? 10 : leaguePo.bye || leaguePo.userSeries.length > 1 ? 5 : 0 : 0;
  let pts = clamp((season.wins - 35) / 2.5, 0, 12) + leaguePts + (playoffs?.reached || 0) * 5 + (playoffs?.champion ? 8 : 0);
  if (pts >= 34) return { g: "A+", t: "DYNASTY ETERNA" };
  if (pts >= 26) return { g: "A", t: "Stagione da incorniciare" };
  if (pts >= 15) return { g: "B", t: "Contender solido" };
  if (pts >= 8) return { g: "C", t: "Buona base, manca il salto" };
  return { g: "D", t: "Ricostruzione necessaria" };
}
export {
  COACHES,
  COACH_CFG,
  DIFFS,
  FIT_CFG,
  FOCUS_CFG,
  GM_NAMES,
  GM_PERSONAS,
  LEAGUE_CFG,
  LEGENDS,
  LEGENDS_POOL,
  LEGENDS_T,
  MILESTONES,
  MULTI_CFG,
  N_TEAMS,
  P,
  PERMS5,
  POS,
  TACTIC_LABEL,
  TEAMS,
  USER_NAME,
  agePlayer,
  analyzeTeam,
  avg,
  bestAssign,
  bo7Prob,
  buildKeeperPool,
  clamp,
  combinations,
  computeRivalAnalyses,
  computeStandings,
  cpuPick,
  declineAmt,
  declineStep,
  deniedDim,
  denyFit,
  drawBossPair,
  dynastyGrade,
  effSp,
  eligOf,
  eraFactor,
  erf,
  gauss,
  generateTradeOffer,
  generateTradeOffers,
  getRngState,
  getSeed,
  gmEmoji,
  gmKeepers,
  gmLabel,
  hashStr,
  isProspect,
  narrateGame,
  narrateSeries,
  normCdf,
  pickImpact,
  pickReceive,
  playerRoll,
  restoreOrig,
  rnd,
  rosterNeeds,
  seasonLegacy,
  seedRng,
  seriesSeverity,
  setRngState,
  setUserName,
  simGmVsGm,
  simulateGmSeries,
  simulateSeason,
  simulateSeries,
  slatePoolDraft,
  slotOf,
  suggestBestStarters,
  weaknessScorer,
  weightedDraftOrder,
  withIsolatedRng,
  worstSeverity
};
