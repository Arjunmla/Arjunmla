
// ================== CONFIG ==================
var USER = 'Arjunmla';
var GH_URL = 'https://github.com/' + USER;

var COLORS = {
  'JavaScript':'#f1e05a',
  'CSS':'#8b5cf6',
  'HTML':'#e34c26',
  'Python':'#4b8bbe',
  'TSQL':'#f59e0b',
  'TypeScript':'#3178c6',
  'Java':'#b07219',
  'C#':'#178600',
  'C++':'#f34b7d',
  'C':'#aaaaaa',
  'PHP':'#4f5d95',
  'Shell':'#89e051',
  'Jupyter Notebook':'#da5b0b'
};

function colorOf(l) {
  return COLORS[l] || '#7dd3fc';
}

// Shown first and used if GitHub cannot be reached
var FALLBACK = {
  stars: 0,
  followers: 0,
  total: 6,
  note: '<b>6</b> public repositories, <b>0</b> stars, <b>25</b> contributions in the last year, a longest streak of <b>3</b> days and <b>0</b> followers.',
  langs: [
    {n:'JavaScript',p:48},
    {n:'CSS',p:28},
    {n:'HTML',p:10},
    {n:'Python',p:10},
    {n:'TSQL',p:4}
  ],
  repos: [
    {name:'Arjunmla',desc:'My GitHub profile repository.',lang:'HTML',pct:100,stars:0,pushed:null,top:'#'},
    {name:'django-blog-app',desc:'A responsive Django blog application with user authentication and blog CRUD.',lang:'Python',pct:55,stars:0,pushed:null},
    {name:'Skypulse-flight-tracker',desc:'Flight tracker web app built with JavaScript.',lang:'JavaScript',pct:98,stars:0,pushed:null},
    {name:'Fast-Api',desc:'',lang:'',pct:0,stars:0,pushed:null}
  ],
  all: ['Skypulse-flight-tracker','Fast-Api','django-blog-app','Arjunmla','django-blog']
};

// ================== HELPERS ==================
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return {
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    }[c];
  });
}

function ago(d) {
  var s = (Date.now() - new Date(d).getTime()) / 1000;

  if (s < 3600) return Math.max(1, Math.floor(s / 60)) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  if (s < 2592000) return Math.floor(s / 86400) + 'd ago';
  if (s < 31536000) return Math.floor(s / 2592000) + 'mo ago';

  return Math.floor(s / 31536000) + 'y ago';
}

// ================== GALAXY ==================
var cv = document.getElementById('galaxy');
var ctx = cv.getContext('2d');

var W, H, cx, cy, R, rot = 0, stars = [];

var armDefs = [
  {c:'#f1e05a',w:48},
  {c:'#8b5cf6',w:28},
  {c:'#e34c26',w:10},
  {c:'#4b8bbe',w:10}
];

var galaxyRepos = [];

function rand() {
  return Math.random();
}

function gauss() {
  return (rand() + rand() + rand() - 1.5) / 1.5;
}

function build() {
  stars = [];

  var total = armDefs.reduce(function (s, a) {
    return s + a.w;
  }, 0);

  for (var i = 0; i < 1100; i++) {
    var p = rand() * total, k = 0;

    while (k < armDefs.length - 1 && p > armDefs[k].w) {
      p -= armDefs[k].w;
      k++;
    }

    var r = Math.pow(rand(), .75);
    var a = k * (Math.PI * 2 / armDefs.length) + r * 5.2 + gauss() * .35;

    stars.push({
      r:r,
      a:a,
      s:rand() * 1.6 + .3,
      c:armDefs[k].c,
      t:rand() * 6.28
    });
  }

  for (var j = 0; j < 160; j++) {
    stars.push({
      r:rand() * 1.4,
      a:rand() * 6.28,
      s:rand() * 1.1 + .2,
      c:'#ffffff',
      t:rand() * 6.28,
      bg:true
    });
  }
}

function size() {
  var d = window.devicePixelRatio || 1;
  var b = cv.getBoundingClientRect();

  W = b.width;
  H = b.height;

  cv.width = W * d;
  cv.height = H * d;

  ctx.setTransform(d, 0, 0, d, 0, 0);

  var wide = W > 640;

  cx = wide ? W * .64 : W * .5;
  cy = wide ? H * .5 : H * .66;

  R = wide
    ? Math.min(W * .34, 250)
    : Math.min(W * .42, 170);
}

function pos(r, a) {
  return [
    cx + Math.cos(a + rot) * r * R * 1.15,
    cy + Math.sin(a + rot) * r * R * .5
  ];
}

function draw(t) {
  ctx.fillStyle = '#050719';
  ctx.fillRect(0, 0, W, H);

  var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * .9);

  g.addColorStop(0, 'rgba(150,160,255,.38)');
  g.addColorStop(.4, 'rgba(90,80,200,.14)');
  g.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (var i = 0; i < stars.length; i++) {
    var s = stars[i];

    var xy = s.bg
      ? [
          cx + Math.cos(s.a) * s.r * W * .5,
          cy + Math.sin(s.a) * s.r * H * .5
        ]
      : pos(s.r, s.a);

    ctx.globalAlpha =
      (s.bg ? .5 : .85) *
      (.55 + .45 * Math.sin(t * .002 + s.t));

    ctx.fillStyle = s.c;
    ctx.beginPath();
    ctx.arc(xy[0], xy[1], s.s, 0, 6.283);
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  ctx.fillStyle = '#fff';
  ctx.shadowColor = '#9aa8ff';
  ctx.shadowBlur = 18;

  ctx.beginPath();
  ctx.ellipse(cx, cy, 9, 5, 0, 0, 6.283);
  ctx.fill();

  ctx.shadowBlur = 0;

  ctx.font = '600 11px Inter, sans-serif';
  ctx.textBaseline = 'middle';

  for (var k = 0; k < galaxyRepos.length; k++) {
    var p = galaxyRepos[k];
    var q = pos(p.r, p.a);

    ctx.shadowColor = p.c;
    ctx.shadowBlur = 12;
    ctx.fillStyle = p.c;

    ctx.beginPath();
    ctx.arc(q[0], q[1], 4, 0, 6.283);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fff';

    var label = p.n + '  \u2605 ' + p.s;

    if (p.side === 'left') {
      ctx.textAlign = 'right';
      ctx.fillText(label, q[0] - 9, q[1]);
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(label, q[0] + 9, q[1]);
    }
  }

  rot += 0.0006;
  requestAnimationFrame(draw);
}

// ================== RENDER ==================
function render(d) {
  document.getElementById('gUser').textContent = '@' + USER.toLowerCase();
  document.getElementById('gSub').textContent = d.stars + ' stars · ' + d.total + ' repositories';
  document.getElementById('statsLine').innerHTML = d.note;

  var top4 = d.langs.slice(0, 4);

  document.getElementById('armList').innerHTML = top4.map(function (l) {
    return '<div class="arm"><i style="background:' + colorOf(l.n) + '"></i>' +
      esc(l.n) + '<span>' + l.p + '%</span></div>';
  }).join('');

  var shown = d.repos.slice(0, 4);

  document.getElementById('projCount').textContent = shown.length + ' projects';

  document.getElementById('repoGrid').innerHTML = shown.map(function (r) {
    var recent = r.pushed && (Date.now() - new Date(r.pushed).getTime()) < 30 * 86400000;

    var donut = r.pct
      ? '<div class="donut" style="--p:' + r.pct + ';--c:' + colorOf(r.lang) + '"><b>' + r.pct + '%</b></div>'
      : '';

    var meta = '★ ' + r.stars + (r.pushed ? ' · updated ' + ago(r.pushed) : '');

    return '<a class="repo" href="' + GH_URL + '/' + encodeURIComponent(r.name) + '" target="_blank">' +
      '<div class="top"><span>' + esc(r.name) + '</span><i class="dot' + (recent || !r.pushed ? ' on' : '') + '"></i></div>' +
      '<div class="body"><h4>' + esc(r.name) + '</h4>' +
      '<p>' + esc(r.desc || 'No description provided.') + '</p>' +
      (r.lang ? '<span class="lang">' + esc(r.lang) + '</span>' : '') +
      '<span class="view">' + meta + ' →</span>' + donut + '</div></a>';
  }).join('');

  document.querySelectorAll('.reveal.show .bar span').forEach(function (b) {
    b.style.width = b.dataset.w + '%';
  });

  armDefs = top4.map(function (l) {
    return { c: colorOf(l.n), w: l.p };
  });

  galaxyRepos = d.all.slice(0, 6).map(function (n, i) {
    var match = d.repos.filter(function (r) {
      return r.name === n;
    })[0];

    var c = match && match.lang
      ? colorOf(match.lang)
      : ['#f1e05a', '#7dd3fc', '#7ab8ff', '#fb7a4f', '#facc15', '#c4b5fd'][i % 6];

    return {
      n: n,
      s: match ? match.stars : 0,
      r: .28 + ((i * 37) % 25) / 100,
      a: .7 + i * 1.15,
      c: c,
      side: i % 2 === 0 ? 'left' : 'right'
    };
  });

  build();
}

// ================== LIVE GITHUB DATA ==================
function getJSON(url) {
  return fetch(url).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}

function loadGitHub() {
  try {
    var c = sessionStorage.getItem('ghdata');

    if (c) {
      var o = JSON.parse(c);

      if (Date.now() - o.t < 600000)
        return Promise.resolve(o.d);
    }
  } catch (e) {}

  return Promise.all([
    getJSON('https://api.github.com/users/' + USER),
    getJSON('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed')
  ]).then(function (res) {
    var user = res[0];
    var list = res[1].filter(function (r) {
      return !r.fork;
    });

    return Promise.all(list.map(function (r) {
      return getJSON(r.languages_url).catch(function () {
        return {};
      });
    })).then(function (langData) {
      var totals = {}, sum = 0;

      var repos = list.map(function (r, i) {
        var ld = langData[i] || {};
        var rs = 0, best = '', bv = 0;

        Object.keys(ld).forEach(function (k) {
          rs += ld[k];
          totals[k] = (totals[k] || 0) + ld[k];
          sum += ld[k];

          if (ld[k] > bv) {
            bv = ld[k];
            best = k;
          }
        });

        return {
          name: r.name,
          desc: r.description,
          lang: best || r.language || '',
          pct: rs ? Math.round(bv / rs * 100) : 0,
          stars: r.stargazers_count,
          pushed: r.pushed_at
        };
      });

      var langs = Object.keys(totals).map(function (k) {
        return {
          n: k,
          p: Math.round(totals[k] / sum * 100)
        };
      }).sort(function (a, b) {
        return b.p - a.p;
      }).filter(function (l) {
        return l.p > 0;
      });

      var stars = list.reduce(function (s, r) {
        return s + r.stargazers_count;
      }, 0);

      var d = {
        stars: stars,
        followers: user.followers,
        total: user.public_repos,
        langs: langs,
        repos: repos,
        all: repos.map(function (r) {
          return r.name;
        }),
        note: '<b>' + user.public_repos +
          '</b> public repositories, <b>' + stars +
          '</b> stars and <b>' + user.followers +
          '</b> followers.'
      };

      try {
        sessionStorage.setItem('ghdata', JSON.stringify({
          t: Date.now(),
          d: d
        }));
      } catch (e) {}

      return d;
    });
  });
}

// ================== START ==================
size();

window.addEventListener('resize', size);

render(FALLBACK);

requestAnimationFrame(draw);

loadGitHub().then(function (d) {
  if (d.repos.length && d.langs.length)
    render(d);
}).catch(function () {
  // keep fallback
});

// ================== ARCADE ==================
(function () {
  var cv = document.getElementById('arc');
  var g = cv.getContext('2d');
  var W = 480, H = 300;

  var scoreEl = document.getElementById('arcScore');
  var bestEl = document.getElementById('arcBest');
  var playBtn = document.getElementById('arcPlay');
  var hintEl = document.getElementById('arcHint');

  var cur = 'snake';
  var state = 'idle';
  var score = 0;
  var raf = 0;
  var last = 0;
  var game = null;
  var overMsg = '';

  var best = {
    snake: 0,
    pong: 0,
    brick: 0,
    runner: 0
  };

  var keys = {};

  try {
    var sv = JSON.parse(localStorage.getItem('arcbest'));
    if (sv)
      for (var k in sv) best[k] = sv[k];
  } catch (e) {}

  var hints = {
    snake: 'Arrow keys / WASD, or swipe on the screen',
    pong: 'Up / Down keys or drag on the screen. First to 5 wins',
    brick: 'Left / Right keys or drag. Clear all the bricks',
    runner: 'Space / Up arrow or tap to jump over the bugs'
  };

  var names = {
    snake: 'SNAKE',
    pong: 'PONG',
    brick: 'BRICK BREAKER',
    runner: 'CODE RUNNER'
  };

  function ri(n) {
    return Math.floor(Math.random() * n);
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function end(msg) {
    state = 'over';
    overMsg = msg;

    if (score > best[cur]) {
      best[cur] = score;

      try {
        localStorage.setItem('arcbest', JSON.stringify(best));
      } catch (e) {}
    }

    ui();
  }

  function ui() {
    scoreEl.textContent = 'Score: ' + score;
    bestEl.textContent = 'Best: ' + best[cur];
  }

  function bg() {
    g.fillStyle = '#070a1c';
    g.fillRect(0, 0, W, H);

    g.strokeStyle = 'rgba(90,100,220,.12)';
    g.lineWidth = 1;
    g.beginPath();

    for (var x = 0; x <= W; x += 20) {
      g.moveTo(x, 0);
      g.lineTo(x, H);
    }

    for (var y = 0; y <= H; y += 20) {
      g.moveTo(0, y);
      g.lineTo(W, y);
    }

    g.stroke();
  }

  function banner(t1, t2) {
    g.fillStyle = 'rgba(5,6,25,.72)';
    g.fillRect(0, 0, W, H);

    g.textAlign = 'center';
    g.fillStyle = '#ffe14a';
    g.font = '700 26px "JetBrains Mono", monospace';
    g.fillText(t1, W / 2, H / 2 - 6);

    g.fillStyle = '#c9c5ff';
    g.font = '600 13px "JetBrains Mono", monospace';
    g.fillText(t2, W / 2, H / 2 + 22);
  }

  // ---- Snake ----
  function Snake() {
    var cs = 20;
    var cols = W / cs;
    var rows = H / cs;
    var snake, dir, nd, food, t, sx = 0, sy = 0;

    function place() {
      do {
        food = {
          x: ri(cols),
          y: ri(rows)
        };
      } while (snake.some(function (s) {
        return s.x === food.x && s.y === food.y;
      }));
    }

    function setDir(dx, dy) {
      if (dx === -dir.x && dy === -dir.y) return;
      nd = { x: dx, y: dy };
    }

    this.init = function () {
      snake = [
        { x: 5, y: 7 },
        { x: 4, y: 7 },
        { x: 3, y: 7 }
      ];

      dir = { x: 1, y: 0 };
      nd = dir;
      t = 0;
      score = 0;
      place();
    };

    this.key = function (k) {
      if (k === 'ArrowUp' || k === 'w') setDir(0, -1);
      else if (k === 'ArrowDown' || k === 's') setDir(0, 1);
      else if (k === 'ArrowLeft' || k === 'a') setDir(-1, 0);
      else if (k === 'ArrowRight' || k === 'd') setDir(1, 0);
    };

    this.pointer = function (x, y, type) {
      if (type === 'down') {
        sx = x;
        sy = y;
        return;
      }

      var dx = x - sx;
      var dy = y - sy;

      if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;

      if (Math.abs(dx) > Math.abs(dy))
        setDir(dx > 0 ? 1 : -1, 0);
      else
        setDir(0, dy > 0 ? 1 : -1);

      sx = x;
      sy = y;
    };

    this.update = function (dt) {
      t += dt;

      if (t < Math.max(60, 115 - score * 2)) return;

      t = 0;
      dir = nd;

      var h = {
        x: snake[0].x + dir.x,
        y: snake[0].y + dir.y
      };

      if (
        h.x < 0 ||
        h.y < 0 ||
        h.x >= cols ||
        h.y >= rows ||
        snake.some(function (s) {
          return s.x === h.x && s.y === h.y;
        })
      ) return end('GAME OVER');

      snake.unshift(h);

      if (h.x === food.x && h.y === food.y) {
        score++;
        place();
      } else {
        snake.pop();
      }
    };

    this.draw = function () {
      bg();

      g.shadowColor = '#ff4d6d';
      g.shadowBlur = 12;
      g.fillStyle = '#ff4d6d';

      g.beginPath();
      g.arc(food.x * cs + 10, food.y * cs + 10, 7, 0, 6.283);
      g.fill();

      g.shadowBlur = 0;

      snake.forEach(function (s, i) {
        g.fillStyle = i === 0 ? '#7CFFB2' : '#34d399';
        g.fillRect(s.x * cs + 1, s.y * cs + 1, cs - 2, cs - 2);
      });
    };
  }

      // ---- Pong ----
    function Pong() {
      var py, cy, bx, by, vx, vy, pl, cp;
      function reset(d) {
        bx = W / 2;
        by = H / 2;
        vx = d * 240;
        vy = (ri(2) ? 1 : -1) * 120;
      }

      this.init = function () {
        py = cy = H / 2 - 30;
        pl = cp = 0;
        score = 0;
        reset(1);
      };

      this.key = function () {};
      this.pointer = function (x, y) {
        py = clamp(y - 30, 0, H - 60);
      };

      this.update = function (dt) {
        var s = dt / 1000;
        if (keys.ArrowUp || keys.w) py -= 300 * s;
        if (keys.ArrowDown || keys.s) py += 300 * s;
        py = clamp(py, 0, H - 60);

        cy += clamp(by - (cy + 30), -190 * s, 190 * s);
        cy = clamp(cy, 0, H - 60);

        bx += vx * s;
        by += vy * s;

        if (by < 4) { by = 4; vy = -vy; }
        if (by > H - 4) { by = H - 4; vy = -vy; }

        if (bx < 30 && vx < 0 && by > py && by < py + 60) {
          vx = -vx * 1.06;
          vy += (by - (py + 30)) * 4;
          bx = 30;
        }

        if (bx > W - 30 && vx > 0 && by > cy && by < cy + 60) {
          vx = -vx * 1.04;
          vy += (by - (cy + 30)) * 3;
          bx = W - 30;
        }

        vy = clamp(vy, -320, 320);

        if (bx < 0) { cp++; reset(1); }
        if (bx > W) { pl++; score = pl; reset(-1); }

        if (pl >= 5) end('YOU WIN!');
        else if (cp >= 5) end('CPU WINS');
      };

      this.draw = function () {
        bg();
        g.fillStyle = 'rgba(255,255,255,.25)';
        for (var y = 0; y < H; y += 20)
          g.fillRect(W / 2 - 1, y, 2, 10);

        g.fillStyle = '#22d3ee';
        g.fillRect(16, py, 10, 60);

        g.fillStyle = '#f472b6';
        g.fillRect(W - 26, cy, 10, 60);

        g.shadowColor = '#fff';
        g.shadowBlur = 10;
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(bx, by, 5, 0, 6.283);
        g.fill();
        g.shadowBlur = 0;

        g.font = '700 20px "JetBrains Mono", monospace';
        g.textAlign = 'center';
        g.fillStyle = '#22d3ee';
        g.fillText(pl, W / 2 - 40, 28);
        g.fillStyle = '#f472b6';
        g.fillText(cp, W / 2 + 40, 28);
      };
    }

    // ---- Brick Breaker ----
    function Brick() {
      var px, bx, by, vx, vy, bricks, lives;
      var colors = ['#f87171', '#fb923c', '#facc15', '#4ade80', '#38bdf8'];

      function resetBall() {
        bx = px + 40;
        by = H - 34;
        vx = 170 * (ri(2) ? 1 : -1);
        vy = -220;
      }

      this.init = function () {
        px = W / 2 - 40;
        lives = 3;
        bricks = [];
        score = 0;

        for (var r = 0; r < 5; r++)
          for (var c = 0; c < 10; c++)
            bricks.push({
              x: c * 46 + 10,
              y: r * 18 + 30,
              w: 42,
              h: 14,
              c: colors[r],
              on: true
            });

        resetBall();
      };

      this.key = function () {};

      this.pointer = function (x) {
        px = clamp(x - 40, 0, W - 80);
      };

      this.update = function (dt) {
        var s = dt / 1000;

        if (keys.ArrowLeft || keys.a) px -= 380 * s;
        if (keys.ArrowRight || keys.d) px += 380 * s;
        px = clamp(px, 0, W - 80);

        bx += vx * s;
        by += vy * s;

        if (bx < 4) { bx = 4; vx = -vx; }
        if (bx > W - 4) { bx = W - 4; vx = -vx; }
        if (by < 4) { by = 4; vy = -vy; }

        if (vy > 0 && by > H - 20 && by < H - 8 && bx > px && bx < px + 80) {
          vy = -Math.abs(vy);
          vx = clamp(vx + (bx - (px + 40)) * 4, -300, 300);
        }

        for (var i = 0; i < bricks.length; i++) {
          var b = bricks[i];

          if (b.on && bx > b.x && bx < b.x + b.w && by > b.y && by < b.y + b.h) {
            b.on = false;
            vy = -vy;
            score += 10;
            break;
          }
        }

        if (by > H) {
          lives--;
          if (lives <= 0) return end('GAME OVER');
          resetBall();
        }

        if (!bricks.some(function (b) { return b.on; }))
          end('YOU WIN!');
      };

      this.draw = function () {
        bg();

        bricks.forEach(function (b) {
          if (b.on) {
            g.fillStyle = b.c;
            g.fillRect(b.x, b.y, b.w, b.h);
          }
        });

        g.fillStyle = '#22d3ee';
        g.fillRect(px, H - 14, 80, 8);

        g.shadowColor = '#fff';
        g.shadowBlur = 10;
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(bx, by, 4, 0, 6.283);
        g.fill();
        g.shadowBlur = 0;

        g.font = '700 12px "JetBrains Mono", monospace';
        g.textAlign = 'left';
        g.fillStyle = '#ff7ad9';
        g.fillText('♥ ' + lives, 10, 16);
      };
    }

    // ---- Code Runner ----
    function Runner() {
      var y, vy, obs, t, speed, dist, gy = 240;

      function jump() {
        if (y >= gy - 28 - 0.5) vy = -540;
      }

      this.init = function () {
        y = gy - 28;
        vy = 0;
        obs = [];
        t = 0.8;
        speed = 230;
        dist = 0;
        score = 0;
      };

      this.key = function (k) {
        if (k === ' ' || k === 'ArrowUp' || k === 'w') jump();
      };

      this.pointer = function (x, yy, type) {
        if (type === 'down') jump();
      };

      this.update = function (dt) {
        var s = dt / 1000;

        vy += 1500 * s;
        y += vy * s;

        if (y > gy - 28) {
          y = gy - 28;
          vy = 0;
        }

        t -= s;

        if (t <= 0) {
          obs.push({
            x: W + 10,
            w: 16 + ri(14),
            h: 20 + ri(22)
          });

          t = (0.75 + Math.random() * 0.9) * (230 / speed) + 0.35;
        }

        speed += 6 * s;
        dist += speed * s;
        score = Math.floor(dist / 10);

        for (var i = obs.length - 1; i >= 0; i--) {
          var o = obs[i];
          o.x -= speed * s;

          if (o.x + o.w < 0) {
            obs.splice(i, 1);
            continue;
          }

          if (60 + 20 > o.x + 3 && 60 + 4 < o.x + o.w - 3 && y + 28 > gy - o.h + 3)
            return end('BUG CRASHED YOU');
        }
      };

      this.draw = function () {
        bg();

        g.fillStyle = '#1e2a5a';
        g.fillRect(0, gy, W, H - gy);

        g.fillStyle = '#4b5bd6';
        g.fillRect(0, gy, W, 2);

        g.fillStyle = '#22d3ee';
        g.fillRect(60, y, 24, 28);

        g.fillStyle = '#070a1c';
        g.fillRect(74, y + 6, 4, 4);

        g.fillStyle = '#7CFFB2';
        g.fillRect(56, y + 12, 4, 6);

        obs.forEach(function (o) {
          g.fillStyle = '#f87171';
          g.fillRect(o.x, gy - o.h, o.w, o.h);

          g.fillStyle = '#fff';
          g.fillRect(o.x + 3, gy - o.h + 5, 3, 3);
          g.fillRect(o.x + o.w - 6, gy - o.h + 5, 3, 3);
        });
      };
    }

    var makers = {
      snake: Snake,
      pong: Pong,
      brick: Brick,
      runner: Runner
    };

    function splash() {
      bg();
      banner(names[cur], 'PRESS  ▶ PLAY NOW');
      ui();
      hintEl.textContent = hints[cur];
    }

    function loop(t) {
      var dt = Math.min(50, t - last);
      last = t;

      if (state === 'play') game.update(dt);

      game.draw();
      ui();

      if (state === 'over')
        banner(overMsg, 'Score ' + score + '  ·  press RESTART');

      if (state === 'play')
        raf = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(raf);
      game = new makers[cur]();
      game.init();
      state = 'play';
      keys = {};
      playBtn.textContent = '⟳ RESTART';
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    playBtn.onclick = start;

    document.querySelectorAll('#gsel button').forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll('#gsel button').forEach(function (x) {
          x.classList.remove('on');
        });

        b.classList.add('on');
        cur = b.dataset.g;
        cancelAnimationFrame(raf);
        state = 'idle';
        score = 0;
        playBtn.textContent = '▶ PLAY NOW';
        splash();
      };
    });

    var blockKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '];

    window.addEventListener('keydown', function (e) {
      if (state !== 'play') return;

      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      if (blockKeys.indexOf(e.key) > -1)
        e.preventDefault();

      keys[k] = true;

      if (game && game.key)
        game.key(k);
    });

    window.addEventListener('keyup', function (e) {
      keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false;
    });

    function pt(e) {
      var r = cv.getBoundingClientRect();
      return [
        (e.clientX - r.left) * W / r.width,
        (e.clientY - r.top) * H / r.height
      ];
    }

    var down = false;

    cv.addEventListener('pointerdown', function (e) {
      if (state !== 'play') return;
      down = true;
      var p = pt(e);

      if (game.pointer)
        game.pointer(p[0], p[1], 'down');
    });

    cv.addEventListener('pointermove', function (e) {
      if (state !== 'play' || !(down || cur === 'pong' || cur === 'brick')) return;

      var p = pt(e);

      if (game.pointer)
        game.pointer(p[0], p[1], 'move');
    });

    window.addEventListener('pointerup', function () {
      down = false;
    });

    splash();
  })();

  // ================== CODEPET ==================
  (function () {
    var pet = {
      food: 80,
      mood: 80,
      energy: 80,
      xp: 0
    };

    try {
      var s = JSON.parse(localStorage.getItem('codepet'));
      if (s)
        for (var k in s) pet[k] = s[k];
    } catch (e) {}

    function cl(v) {
      return Math.max(0, Math.min(100, Math.round(v)));
    }

    var face = document.getElementById('pFace');
    var bub = document.getElementById('pBubble');

    function say(t) {
      bub.textContent = t;
    }

    function save() {
      try {
        localStorage.setItem('codepet', JSON.stringify(pet));
      } catch (e) {}
    }

    function setBar(id, v) {
      document.getElementById(id).style.width = v + '%';
      document.getElementById(id + 'N').textContent = v + '/100';
    }

    function paint() {
      pet.food = cl(pet.food);
      pet.mood = cl(pet.mood);
      pet.energy = cl(pet.energy);

      setBar('pFood', pet.food);
      setBar('pMood', pet.mood);
      setBar('pEnergy', pet.energy);

      document.getElementById('pLv').textContent = 1 + Math.floor(pet.xp / 50);
      document.getElementById('pXp').textContent = pet.xp;

      face.textContent = pet.energy < 20 ? '😴' :
        pet.food < 25 ? '🙀' :
        pet.mood > 70 ? '😸' :
        pet.mood < 30 ? '😿' : '😺';

      save();
    }

    function bump() {
      face.classList.remove('bump');
      void face.offsetWidth;
      face.classList.add('bump');
    }

    var talk = {
      feed: ['Yum! Thanks!', 'Nom nom nom', 'Tasty bytes!'],
      play: ['Wheee!', 'Again again!', 'Catch me!'],
      train: ['Leveling up!', 'Compiling skills...', 'print("Hello!")'],
      pet: ['Purr purr', 'I like you!', 'More pets please']
    };

    function pick(a) {
      return a[Math.floor(Math.random() * a.length)];
    }

    document.querySelectorAll('.pact button').forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.a;

        if (a === 'feed') {
          pet.food += 25;
          pet.energy += 5;
          say(pick(talk.feed));
        } else if (a === 'play') {
          if (pet.energy < 10) say('Too sleepy to play...');
          else {
            pet.mood += 20;
            pet.energy -= 12;
            pet.xp += 5;
            say(pick(talk.play));
          }
        } else if (a === 'train') {
          if (pet.energy < 15) say('Too tired to train...');
          else {
            pet.xp += 15;
            pet.energy -= 18;
            pet.mood -= 4;
            say(pick(talk.train));
          }
        } else {
          pet.mood += 10;
          say(pick(talk.pet));
        }

        bump();
        paint();
      };
    });

    face.onclick = function () {
      pet.mood += 3;
      say(pick(talk.pet));
      bump();
      paint();
    };

    setInterval(function () {
      if (document.hidden) return;

      pet.food -= 2;
      pet.mood -= 2;
      pet.energy -= 1;

      if (pet.food < 25) say('I am hungry...');
      else if (pet.energy < 20) say('Zzz...');

      paint();
    }, 6000);

    paint();
  })();

  // ================== REVEAL ==================
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('show');

        e.target.querySelectorAll('.bar span').forEach(function (b) {
          b.style.width = b.dataset.w + '%';
        });

        io.unobserve(e.target);
      }
    });
  }, { threshold: .15 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    io.observe(el);
  });

