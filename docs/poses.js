// Joint angles in radians. sp/hd: forward lean positive. ua/th/fa: forward swing positive. kn: knee bend (foot back) positive. az: arm inward.
const POSE={
 idle:  {pz:0,sp:.02,hd:0,uaL:.05,uaR:.05,faL:.1,faR:.1,azL:.06,azR:.06,thL:0,thR:0,knL:.03,knR:.03},
 hold:  {pz:0,sp:.05,hd:0,uaL:.95,uaR:.55,faL:.75,faR:1.15,azL:.1,azR:.25,thL:0,thR:0,knL:.03,knR:.03,rifle:'low'},
 aim:   {pz:0,sp:.06,hd:.04,uaL:1.4,uaR:1.25,faL:.25,faR:.8,azL:.12,azR:.3,thL:.12,thR:-.1,knL:.1,knR:.18,rifle:'up'},
 qiyam: {pz:0,sp:.05,hd:.3,uaL:.2,uaR:.2,faL:1.5,faR:1.5,azL:.25,azR:.25,thL:0,thR:0,knL:.02,knR:.02},
 ruku:  {pz:-.34,sp:1.5,hd:-.35,uaL:1.3,uaR:1.3,faL:.05,faR:.05,azL:0,azR:0,thL:.9,thR:.9,knL:.9,knR:.9},
 sajda: {pz:-.2,sp:2.2,hd:-.15,uaL:1.3,uaR:1.3,faL:2.3,faR:2.3,azL:0,azR:0,thL:.15,thR:.15,knL:1.72,knR:1.72},
 jalsa: {pz:-.28,sp:.1,hd:.25,uaL:.3,uaR:.3,faL:0,faR:0,azL:0,azR:0,thL:1.29,thR:1.29,knL:2.86,knR:2.86},
 dead:  {pz:0,sp:0,hd:0,uaL:.3,uaR:-.2,faL:.2,faR:.2,azL:.4,azR:.4,thL:.1,thR:-.1,knL:.1,knR:.2}
};
const LEG1=.44,LEG2=.43,FOOT=.06;
function groundY(P){const f=(th,kn)=>LEG1*Math.cos(th)+LEG2*Math.cos(kn-th)+FOOT;return Math.max(f(P.thL,P.knL),f(P.thR,P.knR))}
// prayer timeline: [pose,seconds]
const PRAYER=[['qiyam',1.4],['ruku',1.3],['qiyam',.9],['sajda',1.5],['jalsa',.9],['sajda',1.5],['qiyam',1.1],['ruku',1.1],['qiyam',.8],['sajda',1.3],['jalsa',.8],['sajda',1.3],['jalsa',1.6]];
const PRAYER_T=PRAYER.reduce((a,b)=>a+b[1],0);
function prayerPose(t){let a=0;for(const p of PRAYER){if(t<a+p[1])return p[0];a+=p[1]}return 'qiyam'}
