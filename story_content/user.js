window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script2 = function()
{
  function pasangIdle(nama, jarakY, durasiMs) {
  const cek = setInterval(() => {
    const target = document.querySelector(`[data-acc-text="${nama}" i], [aria-label="${nama}" i]`);
    if (!target) return;

    clearInterval(cek);

    // Mengambil wadah satu Group penuh agar seluruh bagian koin/dadu bergerak utuh
    const item = target.closest('.slide-object') || target;
    const grupUtuh = (item.parentElement && item.parentElement.closest('.slide-object')) || item;

    if (grupUtuh.dataset.idleJalan) return;
    grupUtuh.dataset.idleJalan = 'true';

    grupUtuh.animate(
      [
        { marginTop: '0px' },
        { marginTop: `${jarakY}px` }
      ],
      {
        duration: durasiMs,
        iterations: Infinity,
        direction: 'alternate',
        easing: 'ease-in-out'
      }
    );
  }, 200);
}

pasangIdle('koin', -14, 1600);
pasangIdle('dadu', 14, 2000);
}

window.Script3 = function()
{
  function pasangZoomMinim(daftarIkon) {
  daftarIkon.forEach((nama) => {
    const cek = setInterval(() => {
      const kandidat = Array.from(
        document.querySelectorAll(`[data-acc-text="${nama}" i], [aria-label="${nama}" i]`)
      );
      const target = kandidat.find(el => el.textContent.trim() === '') || kandidat[0];
      if (!target) return;

      clearInterval(cek);

      const item = target.closest('.slide-object') || target;
      const parentGrup = item.parentElement && item.parentElement.closest('.slide-object');
      const objekIkon = (parentGrup && parentGrup.offsetWidth > 0) ? parentGrup : item;

      if (objekIkon.dataset.zoomMinimJalan) return;
      objekIkon.dataset.zoomMinimJalan = 'true';

      objekIkon.style.setProperty('transform-origin', '50% 50%', 'important');

      objekIkon.animate(
        [
          { scale: '1' },
          { scale: '1.02' }
        ],
        {
          duration: 1400,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out'
        }
      );
    }, 200);
  });
}

pasangZoomMinim(['beranda', 'materi', 'latihan', 'evaluasi', 'refleksi']);
}

window.Script4 = function()
{
  setTimeout(function () {
    var tombolList = document.querySelectorAll('[data-acc-text="asd"]');

    tombolList.forEach(function (el, index) {
        el.style.cursor = 'pointer';

        if (el._idleAnim) {
            el._idleAnim.cancel();
        }

        // Gunakan properti CSS 'translate' mandiri agar tidak menimpa posisi koordinat Storyline
        var supportTranslateProp = window.CSS && CSS.supports('translate', '0px');
        var baseTransform = el.style.transform || '';

        var keyframes = supportTranslateProp
            ? [
                { translate: '0px 0px', offset: 0 },      // Posisi awal
                { translate: '0px -5px', offset: 0.25 },  // Naik dikit
                { translate: '0px -3px', offset: 0.45 },  // Turun dikit (melayang)
                { translate: '0px -7px', offset: 0.68 },  // Naik dikit lagi
                { translate: '0px 2px', offset: 0.90 },   // Turun ringan (efek drop)
                { translate: '0px 0px', offset: 1 }       // Settle kembali ke posisi normal
            ]
            : [
                { transform: baseTransform + ' translateY(0px)', offset: 0 },
                { transform: baseTransform + ' translateY(-5px)', offset: 0.25 },
                { transform: baseTransform + ' translateY(-3px)', offset: 0.45 },
                { transform: baseTransform + ' translateY(-7px)', offset: 0.68 },
                { transform: baseTransform + ' translateY(2px)', offset: 0.90 },
                { transform: baseTransform + ' translateY(0px)', offset: 1 }
            ];

        var anim = el.animate(keyframes, {
            duration: 2200,         // Durasi 1 siklus melayang-turun (2,2 detik)
            delay: index * 350,     // Jeda tiap tombol agar tidak bergerak kaku bersamaan
            iterations: Infinity,
            easing: 'ease-in-out'
        });

        el._idleAnim = anim;

        // Saat kursor diarahkan (hover), tombol terangkat siap diklik
        el.addEventListener('mouseenter', function () {
            anim.pause();
            if (supportTranslateProp) {
                el.style.transition = 'translate 0.18s ease-out';
                el.style.translate = '0px -4px';
            }
        });

        el.addEventListener('mouseleave', function () {
            if (supportTranslateProp) {
                el.style.translate = '';
            }
            anim.play();
        });
    });
}, 150);
}

};
