function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5z18zhrbZVt":
        Script1();
        break;
      case "6Dj6F0DiQ65":
        Script2();
        break;
      case "5sfqSMy4QWT":
        Script3();
        break;
      case "6DjkwZvPXDx":
        Script4();
        break;
  }
}

window.InitExecuteScripts = function()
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
window.Script1 = function()
{
  const target = object('6Z94nJ6LwBm');
const duration = 1250;
const easing = 'ease-out';
const id = '5dhypKcgn6j';
player.addForTriggers(
id,
target.animate(
[ {rotate: '0deg' }, 
{rotate: `-${360}deg` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
