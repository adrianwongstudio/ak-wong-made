---
title: Toastmasters Distinguished Status
year: 2026
client: Toastmasters District 21 and District 227
category: Data Analytics
stack: [Python, JavaScript, GitHub Actions, GitHub Pages]
liveUrl: https://adrianwongstudio.github.io/tm-dcp/?d=21&lang=en
repoUrl: https://github.com/adrianwongstudio/tm-dcp
thumb: /media/toastmasters/dashboard-home.jpg
featured: true
hasCaseStudy: true
order: 2
teaser: >
  Toastmasters' official dashboard is hard to skim and buries what district
  leaders need. This one shows every club's progress on a single page, points
  to who needs help, and estimates the district's chance of finishing the year
  Distinguished. Built for Districts 21 and 227, it now covers every Toastmasters district.
blocks:
  - chapterTitle: The problem
    image: /media/toastmasters/01-old-district-dashboard.png
    caption: District Dashboard — Toastmasters International
    body: >
      The official district dashboard doesn't display a club's points toward the
      Distinguished Club Program in any visual way. It's not the most readable at
      a glance. I was a District Leader in the past, so I knew the pain first-hand.


      [dashboards.toastmasters.org/District.aspx?id=21&hideclub=1](https://dashboards.toastmasters.org/District.aspx?id=21&hideclub=1)

  - image: /media/toastmasters/02-old-club-dashboard.png
    caption: Club Dashboard — Toastmasters International
    body: >
      District leaders had to click into every single club to see its score. Fine
      for one club at a time, terrible for reviewing an entire district on a call.


      [dashboards.toastmasters.org/ClubReport.aspx?id=05265003](https://dashboards.toastmasters.org/ClubReport.aspx?id=05265003)

  - chapterTitle: What was built
    image: /media/toastmasters/dashboard-forecast.jpg
    caption: District 227's goals and forecast, December 2026
    body: >
      The first thing a leader wants to know is whether the district is on track.
      The dashboard answers with a percentage, then names the goal most likely to
      hold it back.


      I built this forecast for District 227. A forecast for each club is coming next.


      I tested the forecast against three finished years. Forecasts made at the end
      of November were right 83% of the time. The page says it's an estimate, not an
      official Toastmasters status.

  - image: /media/toastmasters/dashboard-goals.jpg
    caption: Goal completion, weakest goal first
    body: >
      Next question: where should we spend our time? Goals are sorted worst first,
      so the top of the chart is where support helps most. Beside it, five years of
      results show whether the district is getting stronger.


      Separate lists name the clubs with missing dues, officer lists or success
      plans. Each list downloads to Excel for follow-up.

  - image: /media/toastmasters/dashboard-clubs.jpg
    caption: Every club in the district, in one table
    body: >
      One row per club: its score, all ten goals, its membership and its trend. A
      filled square is a goal achieved and an outlined one is still reachable.
      Search by name or filter by division.

  - image: /media/toastmasters/dashboard-club-detail.jpg
    caption: One club's record for the current year
    body: >
      Select any club to see what it has finished, what's left and when each goal
      is due. A district leader can go through it with the club on a call without
      opening half a dozen tabs.

  - chapterTitle: From one district to all of them
    body: >
      My first version covered District 21 only. It read one web page per club, per
      month, per year, which came to 13,560 downloads for a single district.


      I rebuilt it around a spreadsheet export that Toastmasters already publishes.
      Now 972 downloads cover six years of all 162 districts: the 94 that exist
      today and the 68 closed in the 2026–27 realignment.


      The rebuild also fixed a mistake. The old method had counted 82 clubs in
      District 21's 2023–24 results that belonged to other districts that year.


      The dashboard now updates itself every Sunday and can be read in seven languages.
---
