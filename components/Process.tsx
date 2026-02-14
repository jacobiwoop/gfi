import React, { useEffect, useState, useRef } from 'react';

const processSteps = [
  { id: 1, title: 'Sourcing Rigoureux', description: 'Sélection des meilleures graines auprès des coopératives partenaires.', icon: '🌱' },
  { id: 2, title: 'Pression à Froid', description: 'Extraction mécanique lente (<50°C) pour préserver les nutriments.', icon: '💧' },
  { id: 3, title: 'Filtration & Contrôle', description: 'Purification naturelle et analyses qualité en laboratoire.', icon: '🔬' },
  { id: 4, title: 'Conditionnement & Expédition', description: 'Emballage sécurisé (fûts ou flacons) et logistique export.', icon: '📦' },
];

const Process: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;

      // Logic: Animation is driven by the center of the viewport (50% of screen).
      // We want progress 0 when the center of screen hits the first step (approx 10% down section).
      // We want progress 1 when the center of screen hits the last step (approx 90% down section).
      
      const viewportCenter = windowHeight * 0.5;
      
      // Position of the viewport center relative to the top of the section (in pixels)
      const centerRelativeY = viewportCenter - rect.top;
      
      // Define the active range within the section height
      // First step is at ~10%, Last step is at ~90%
      const startY = sectionHeight * 0.10;
      const endY = sectionHeight * 0.90;
      const distance = endY - startY;

      let progress = (centerRelativeY - startY) / distance;
      
      // Clamp between 0 and 1
      progress = Math.max(0, Math.min(1, progress));

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll); // Handle resize too
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Helper to calculate segment progress
  // totalProgress: 0-1
  // segmentIndex: 0, 1, 2
  const getSegmentProgress = (segmentIndex: number) => {
    // There are 3 segments connecting 4 nodes.
    // We assume equal distribution for the animation timing to match visual spacing.
    const totalSegments = 3;
    const segmentSize = 1 / totalSegments;
    const start = segmentIndex * segmentSize;
    
    // Normalize progress for this segment between 0 and 1
    let p = (scrollProgress - start) / segmentSize;
    return Math.max(0, Math.min(1, p));
  };

  return (
    <section ref={sectionRef} id="process" className="py-32 bg-white relative overflow-hidden">
      
      {/* Custom Abstract SVG Shape */}
      <div className="absolute top-0 right-0 z-0 pointer-events-none opacity-50 translate-x-1/3 -translate-y-1/4">
        <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 700 700" width="700" height="700" style={{ overflow: 'hidden', display: 'block' }}>
            <defs>
                <linearGradient id="two-3" x1="350" y1="-350" x2="350" y2="350" spreadMethod="pad" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="hsl(1.4, 100%, 67%)" stopOpacity="1"></stop>
                    <stop offset="100%" stopColor="hsl(167, 52%, 78%)" stopOpacity="1"></stop>
                </linearGradient>
            </defs>
            <g id="two-0" transform="matrix(1 0 0 1 0 0)" opacity="1">
                <path transform="matrix(1 0 0 1 350 350)" id="two-101" d="M 242.723082 51.592383 C 230.468907 65.194649 205.112139 72.229545 203.102359 90.426996 C 198.436316 132.675436 273.819164 155.98791 273.196216 198.488669 C 272.847223 222.298838 255.75315 254.551381 232.170149 257.851073 C 165.095576 267.236027 137.305445 104.459441 73.62534 127.52283 C 53.882683 134.673141 65.429117 169.361121 61.745494 190.033092 C 52.715737 240.706812 76.982067 312.561816 36.144652 343.893396 C 17.321052 358.335376 -15.158157 349.282845 -35.41248 336.927235 C -61.021704 321.305009 -55.887226 269.047357 -84.64483 260.509997 C -115.39875 251.379984 -143.389672 311.712909 -173.358115 300.265062 C -197.674414 290.976315 -206.111361 254.255405 -205.501473 228.232507 C -204.42382 182.250875 -114.714438 140.17358 -142.804836 103.753785 C -178.435587 57.557763 -292.359174 194.026874 -315.719106 140.567202 C -339.831398 85.38574 -180.036767 94.105426 -166.582209 35.408141 C -163.597567 22.387247 -188.762477 13.110914 -186.202071 0 C -183.047178 -16.155069 -147.197889 -14.869236 -147.388418 -31.328376 C -147.897987 -75.348289 -247.833481 -68.984722 -253.107155 -112.690566 C -255.386812 -131.583335 -235.31565 -152.263655 -217.085384 -157.721764 C -181.803461 -168.285109 -147.487707 -127.831403 -110.948175 -123.220432 C -98.349741 -121.630619 -80.686031 -115.906497 -72.545236 -125.652035 C -40.171809 -164.407031 -138.25847 -90.214271 -277.650975 C -41.907149 -293.284164 -65.705294 -147.146545 -15.070776 -143.388854 C 3.690677 -141.996529 1.165463 -185.971072 19.810228 -188.481736 C 33.434549 -190.316358 43.813848 -173.577187 53.107107 -163.446871 C 62.134592 -153.60627 61.55937 -132.210949 74.553242 -129.130004 C 109.232237 -120.907351 131.471805 -189.844705 166.817417 -185.269513 C 183.94469 -183.052531 187.775826 -155.494156 203.125567 -147.579364 C 231.63427 -132.879411 272.620577 -151.104357 299.260262 -133.239254 C 318.977925 -120.016197 337.219689 -95.151744 336.088056 -71.437722 C 334.694572 -42.23649 301.436492 -23.237934 283.698054 -0.000001 C 270.505915 17.282133 257.275521 35.439019 242.723082 51.592383 Z " fill="hsl(10, 75%, 40%)" strokeWidth="1" strokeOpacity="1" fillOpacity="1" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="4"></path>
            </g>
        </svg>
      </div>

      {/* Leaves Pattern SVG (Left) */}
      <div className="absolute top-1/2 left-0 z-0 pointer-events-none opacity-40 -translate-x-1/4 -translate-y-1/2 w-[600px] h-[600px]">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.dev/svgjs" viewBox="0 0 640 800"><g fill="hsl(305, 86%, 52%)"><path d="M235 261H285C313 261 335 283 335 311H285C257 311 235 289 235 261Z " transform="matrix(0.14811669404499966,-0.516544298186496,0.516544298186496,0.14811669404499966,95.05507291583723,390.85375048628146)" opacity="0.83"></path><path d="M472 90H522C550 90 572 112 572 140H522C494 140 472 118 472 90Z " transform="matrix(-0.18677737230139668,-0.4400199144185891,0.4400199144185891,-0.18677737230139668,568.8954981831913,366.1697931411641)" opacity="0.73"></path><path d="M-12 562H38C66 562 88 584 88 612H38C10 612 -12 590 -12 562Z " transform="matrix(-0.09458937788539941,-0.4866201638684631,0.4866201638684631,-0.09458937788539941,-244.0516398311426,661.015531045731)" opacity="0.76"></path><path d="M71 122H121C149 122 171 144 171 172H121C93 172 71 150 71 122Z " transform="matrix(-0.3599451653062031,-0.22491870216778276,0.22491870216778276,-0.3599451653062031,131.4903157833865,227.12710226231357)" opacity="0.65"></path><path d="M247 414H297C325 414 347 436 347 464H297C269 464 247 442 247 414Z " transform="matrix(0.19509978811688752,-0.5082523245473826,0.5082523245473826,0.19509978811688752,15.932592452983442,504.302133407259)" opacity="0.84"></path><path d="M72 563H122C150 563 172 585 172 613H122C94 613 72 591 72 563Z " transform="matrix(-0.2999883186151725,-0.3331707809565777,0.3331707809565777,-0.2999883186151725,-37.30584433141664,805.0399666224239)" opacity="0.69"></path><path d="M57 25H107C135 25 157 47 157 75H107C79 75 57 53 57 25Z " transform="matrix(-0.11619441383940744,0.24917972460316098,-0.24917972460316098,-0.11619441383940744,131.89178851097464,29.14749015943215)" opacity="0.42"></path><path d="M224 501H274C302 501 324 523 324 551H274C246 551 224 529 224 501Z " transform="matrix(0.10093128186982271,-0.5192464314804294,0.5192464314804294,0.10093128186982271,-26.778794191037264,615.1836679621109)" opacity="0.81"></path><path d="M283 331H333C361 331 383 353 383 381H333C305 381 283 359 283 331Z " transform="matrix(0.26960780492339587,-0.4863853552757089,0.4863853552757089,0.26960780492339587,70.06741448235675,421.98594475408214)" opacity="0.85"></path><path d="M183 582H233C261 582 283 604 283 632H233C205 632 183 610 183 582Z " transform="matrix(-0.07799394374918932,-0.49243438048192356,0.49243438048192356,-0.07799394374918932,-47.7350800589665,769.0795345080461)" opacity="0.77"></path><path d="M426 740H476C504 740 526 762 526 790H476C448 790 426 768 426 740Z " transform="matrix(-0.1498969277368434,-0.46133530676883133,0.46133530676883133,-0.1498969277368434,194.42942792458143,1099.266755740649)" opacity="0.75"></path><path d="M131 735H181C209 735 231 757 231 785H181C153 785 131 763 131 735Z " transform="matrix(-0.25757053696989884,-0.3818640247504394,0.3818640247504394,-0.25757053696989884,-62.596391618782235,1024.8709965769526)" opacity="0.71"></path><path d="M237 647H287C315 647 337 669 337 697H287C259 697 237 675 237 647Z " transform="matrix(0.14811669404499966,-0.516544298186496,0.516544298186496,0.14811669404499966,-102.62725957224029,720.7137951812846)" opacity="0.83"></path><path d="M-13 231H37C65 231 87 253 87 281H37C9 281 -13 259 -13 231Z " transform="matrix(-0.09458937788539941,-0.4866201638684631,0.4866201638684631,-0.09458937788539941,-84.07495496856677,298.21982680179536)" opacity="0.76"></path><path d="M150 267H200C228 267 250 289 250 317H200C172 317 150 295 150 267Z " transform="matrix(-0.22715177966373026,-0.4097926582082619,0.4097926582082619,-0.22715177966373026,125.77089973593358,440.2868513034616)" opacity="0.72"></path><path d="M339 394H389C417 394 439 416 439 444H389C361 444 339 422 339 394Z " transform="matrix(0.22350309478283087,-0.5019961699636372,0.5019961699636372,0.22350309478283087,91.72090091471478,520.6287134018487)" opacity="0.84"></path><path d="M541 658H591C619 658 641 680 641 708H591C563 708 541 686 541 658Z " transform="matrix(-0.07692365620986273,0.25160594233740347,-0.25160594233740347,-0.07692365620986273,808.3087394364754,586.8397452699307)" opacity="0.40"></path><path d="M375 19H425C453 19 475 41 475 69H425C397 69 375 47 375 19Z " transform="matrix(0.05445624516339749,-0.5181165632930621,0.5181165632930621,0.05445624516339749,379.0589670206613,261.80346461236195)" opacity="0.80"></path><path d="M305 163H355C383 163 405 185 405 213H355C327 213 305 191 305 163Z " transform="matrix(0.2699197897575932,-0.4869481908155213,0.4869481908155213,0.2699197897575932,167.63221476273642,310.1216872650825)" opacity="0.86"></path><path d="M-3 309H47C75 309 97 331 97 359H47C19 359 -3 337 -3 309Z " transform="matrix(-0.14234135458209446,-0.46557759235342255,0.46557759235342255,-0.14234135458209446,-101.8128721806847,403.4241592710304)" opacity="0.75"></path><path d="M125 18H175C203 18 225 40 225 68H175C147 68 125 46 125 18Z " transform="matrix(-0.06258919243870793,0.25103153967857555,-0.25103153967857555,-0.06258919243870793,196.74746488295267,1.7608158311137245)" opacity="0.40"></path><path d="M132 506H182C210 506 232 528 232 556H182C154 556 132 534 132 506Z " transform="matrix(-0.25757053696989884,-0.3818640247504394,0.3818640247504394,-0.25757053696989884,26.10804058603827,737.2692076355962)" opacity="0.71"></path><path d="M314 241H364C392 241 414 263 414 291H364C336 291 314 269 314 241Z " transform="matrix(0.2609506387979044,-0.4907767725362506,0.4907767725362506,0.2609506387979044,138.46734598292014,375.22987528295266)" opacity="0.85"></path><path d="M507 443H557C585 443 607 465 607 493H557C529 493 507 471 507 443Z " transform="matrix(-0.30902073340369746,0.13758489486640796,-0.13758489486640796,-0.30902073340369746,793.5142793033385,535.9869167923412)" opacity="0.52"></path><path d="M66 239H116C144 239 166 261 166 289H116C88 289 66 267 66 239Z " transform="matrix(-0.28975009077390407,-0.3453107116342985,0.3453107116342985,-0.28975009077390407,58.44898265831807,380.5500665138893)" opacity="0.69"></path><path d="M547 21H597C625 21 647 43 647 71H597C569 71 547 49 547 21Z " transform="matrix(-0.035272442626782766,-0.5044194300646376,0.5044194300646376,-0.035272442626782766,594.854354465216,348.7609321094207)" opacity="0.78"></path><path d="M202 17H252C280 17 302 39 302 67H252C224 67 202 45 202 17Z " transform="matrix(-0.24086756700820242,0.2021118866391515,-0.2021118866391515,-0.24086756700820242,321.18732612491135,1.1842423812783167)" opacity="0.48"></path><path d="M59 723H109C137 723 159 745 159 773H109C81 773 59 751 59 723Z " transform="matrix(-0.28975009077390407,-0.3453107116342985,0.3453107116342985,-0.28975009077390407,-117.70965240809971,1002.3719354670188)" opacity="0.69"></path><path d="M329 655H379C407 655 429 677 429 705H379C351 705 329 683 329 655Z " transform="matrix(0.2512438936265503,-0.49309390507548634,0.49309390507548634,0.2512438936265503,-51.52529113579328,696.0367423575551)" opacity="0.85"></path></g><g fill="none" stroke-width="3" stroke="hsl(305, 86%, 52%)"><path d="M-4 480H46C74 480 96 502 96 530H46C18 530 -4 508 -4 480Z " transform="matrix(-0.14234135458209446,-0.46557759235342255,0.46557759235342255,-0.14234135458209446,-182.56898182770206,598.2989533122151)" opacity="0.75"></path><path d="M-6 391H44C72 391 94 413 94 441H44C16 441 -6 419 -6 391Z " transform="matrix(-0.14234135458209446,-0.46557759235342255,0.46557759235342255,-0.14234135458209446,-143.4172588174116,495.6994175697019)" opacity="0.75"></path><path d="M459 13H509C537 13 559 35 559 63H509C481 63 459 41 459 13Z " transform="matrix(0.45931665739683936,-0.3719472953404622,0.3719472953404622,0.45931665739683936,261.0738241620712,209.86714034721538)" opacity="0.91"></path><path d="M384 596H434C462 596 484 618 484 646H434C406 646 384 624 384 596Z " transform="matrix(0.09164819152417053,-0.5197627223918714,0.5197627223918714,0.09164819152417053,71.45203427315789,789.6634945815623)" opacity="0.81"></path><path d="M393 116H443C471 116 493 138 493 166H443C415 166 393 144 393 116Z " transform="matrix(0.1384964621466257,-0.5168758333997462,0.5168758333997462,0.1384964621466257,308.76657475968057,350.44799303341335)" opacity="0.82"></path><path d="M129 183H179C207 183 229 205 229 233H179C151 233 129 211 129 183Z " transform="matrix(-0.25757053696989884,-0.3818640247504394,0.3818640247504394,-0.25757053696989884,145.6774089695205,329.9283321200676)" opacity="0.71"></path><path d="M434 664H484C512 664 534 686 534 714H484C456 714 434 692 434 664Z " transform="matrix(-0.23968433111716422,-0.3989017145192039,0.3989017145192039,-0.23968433111716422,325.16393495697594,1047.2109339670208)" opacity="0.71"></path><path d="M394 205H444C472 205 494 227 494 255H444C416 255 394 233 394 205Z " transform="matrix(0.018016106600778684,-0.5159137917919016,0.5159137917919016,0.018016106600778684,317.3406765571169,454.92201903742523)" opacity="0.79"></path><path d="M-4 159H46C74 159 96 181 96 209H46C18 209 -4 187 -4 159Z " transform="matrix(-0.10264855966180944,-0.48292350447954313,0.48292350447954313,-0.10264855966180944,-38.13609107979269,225.10181618383191)" opacity="0.76"></path><path d="M414 355H464C492 355 514 377 514 405H464C436 405 414 383 414 355Z " transform="matrix(-0.06118300890520179,-0.49829562002981925,0.49829562002981925,-0.06118300890520179,303.03658052068226,634.4587110778128)" opacity="0.77"></path><path d="M551 580H601C629 580 651 602 651 630H601C573 630 551 608 551 580Z " transform="matrix(-0.016948269736055156,0.24237154912405584,-0.24237154912405584,-0.016948269736055156,757.8206973314229,469.5884021667558)" opacity="0.37"></path><path d="M279 733H329C357 733 379 755 379 783H329C301 783 279 761 279 733Z " transform="matrix(0.2514425371811339,-0.493483765002563,0.493483765002563,0.2514425371811339,-127.78528860453582,729.7627155025438)" opacity="0.85"></path><path d="M-14 10H36C64 10 86 32 86 60H36C8 60 -14 38 -14 10Z " transform="matrix(-0.375,4.592425496802574e-17,-4.592425496802574e-17,-0.375,49.5,48.125)" opacity="0.57"></path><path d="M357 732H407C435 732 457 754 457 782H407C379 782 357 760 357 732Z " transform="matrix(0.19498364758777978,-0.5079497681250362,0.5079497681250362,0.19498364758777978,-56.87631903887882,816.1329344029405)" opacity="0.84"></path><path d="M471 594H521C549 594 571 616 571 644H521C493 644 471 622 471 594Z " transform="matrix(-0.3840519829450439,-0.0816327689973524,0.0816327689973524,-0.3840519829450439,670.5603991050068,899.2588500906027)" opacity="0.60"></path><path d="M202 725H252C280 725 302 747 302 775H252C224 775 202 753 202 725Z " transform="matrix(-0.01777157415888771,-0.5089112988500164,0.5089112988500164,-0.01777157415888771,-125.20503744947263,891.5743279293699)" opacity="0.78"></path><path d="M463 269H513C541 269 563 291 563 319H513C485 319 463 297 463 269Z " transform="matrix(-0.3662050589447172,-0.20299077886085148,0.20299077886085148,-0.3662050589447172,641.1839062535496,505.79855688536367)" opacity="0.64"></path><path d="M188 342H238C266 342 288 364 288 392H238C210 392 188 370 188 342Z " transform="matrix(-0.07799394374918932,-0.49243438048192356,0.49243438048192356,-0.07799394374918932,75.8391409754411,512.8231599106502)" opacity="0.77"></path><path d="M5 644H55C83 644 105 666 105 694H55C27 694 5 672 5 644Z " transform="matrix(-0.1867031431895536,-0.4398450415898406,0.4398450415898406,-0.1867031431895536,-228.9876599481779,818.0958800812526)" opacity="0.73"></path><path d="M493 730H543C571 730 593 752 593 780H543C515 780 493 758 493 730Z " transform="matrix(-0.3635661127633022,0.03821233825050167,-0.03821233825050167,-0.3635661127633022,769.266714609602,1008.7431154662708)" opacity="0.56"></path><path d="M371 295H421C449 295 471 317 471 345H421C393 345 371 323 371 295Z " transform="matrix(0.14800515952675633,-0.5161553310965874,0.5161553310965874,0.14800515952675633,193.52012188832762,489.9397433431013)" opacity="0.83"></path><path d="M119 646H169C197 646 219 668 219 696H169C141 696 119 674 119 646Z " transform="matrix(-0.2797456372141138,-0.3580580874947259,0.3580580874947259,-0.2797456372141138,-23.97996401977585,919.2211393572791)" opacity="0.70"></path><path d="M156 421H206C234 421 256 443 256 471H206C178 471 156 449 156 421Z " transform="matrix(-0.1866876466782212,-0.43980853409695614,0.43980853409695614,-0.1866876466782212,48.303049008471135,619.8632484424596)" opacity="0.73"></path><path d="M153 100H203C231 100 253 122 253 150H203C175 150 153 128 153 100Z " transform="matrix(-0.37817754472075815,-0.15279364608913415,0.15279364608913415,-0.37817754472075815,260.67083581717213,203.289303246189)" opacity="0.63"></path><path d="M237 97H287C315 97 337 119 337 147H287C259 147 237 125 237 97Z " transform="matrix(-0.1573664583353703,-0.4570253800789016,0.4570253800789016,-0.1573664583353703,276.4070771726253,272.36499199955995)" opacity="0.74"></path><path d="M71 440H121C149 440 171 462 171 490H121C93 490 71 468 71 440Z " transform="matrix(-0.2999883186151725,-0.3331707809565777,0.3331707809565777,-0.2999883186151725,2.3741734076272536,644.8082326518011)" opacity="0.69"></path><path d="M475 176H525C553 176 575 198 575 226H525C497 226 475 204 475 176Z " transform="matrix(-0.3840519829450439,-0.0816327689973524,0.0816327689973524,-0.3840519829450439,710.2191044776803,321.0516522955638)" opacity="0.60"></path></g></svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-32">
          <h2 className="text-3xl md:text-5xl font-bold text-gfi-blue mb-6">Un Processus Industriel Maîtrisé</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            De la terre à la bouteille, une traçabilité exemplaire.
          </p>
        </div>

        {/* Desktop Zig-Zag Layout */}
        <div className="relative hidden md:block min-h-[1000px] max-w-4xl mx-auto">
          
          {/* SVG Container for the lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Grey Arrowhead for empty state */}
              <marker id="arrow-grey" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L6,3 z" fill="#e5e7eb" />
              </marker>
              
              {/* Green Arrowhead for active state */}
              <marker id="arrow-green" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
              </marker>
            </defs>

            {/* SEGMENT 1: Node 1 (25, 10) -> Node 2 (75, 36) */}
            <g>
              {/* Background Path with Arrow */}
              <line x1="25%" y1="10%" x2="75%" y2="36%" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow-grey)" />
              
              {/* Filling Path (No Arrow) */}
              <line x1="25%" y1="10%" x2="75%" y2="36%" stroke="#10b981" strokeWidth="3" 
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - getSegmentProgress(0)}
                style={{ transition: 'stroke-dashoffset 0.1s linear' }}
              />
              
              {/* Active Arrow Overlay (Only visible when segment is full) */}
              <line x1="74.9%" y1="35.9%" x2="75%" y2="36%" stroke="transparent" strokeWidth="3" markerEnd="url(#arrow-green)" 
                style={{ opacity: getSegmentProgress(0) >= 0.95 ? 1 : 0, transition: 'opacity 0.2s' }}
              />
            </g>

            {/* SEGMENT 2: Node 2 (75, 36) -> Node 3 (25, 62) */}
            <g>
               <line x1="75%" y1="36%" x2="25%" y2="62%" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow-grey)" />
               
               <line x1="75%" y1="36%" x2="25%" y2="62%" stroke="#10b981" strokeWidth="3" 
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - getSegmentProgress(1)}
                style={{ transition: 'stroke-dashoffset 0.1s linear' }}
              />

              <line x1="25.1%" y1="61.9%" x2="25%" y2="62%" stroke="transparent" strokeWidth="3" markerEnd="url(#arrow-green)" 
                style={{ opacity: getSegmentProgress(1) >= 0.95 ? 1 : 0, transition: 'opacity 0.2s' }}
              />
            </g>

            {/* SEGMENT 3: Node 3 (25, 62) -> Node 4 (75, 90) */}
            <g>
               <line x1="25%" y1="62%" x2="75%" y2="90%" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow-grey)" />
               
               <line x1="25%" y1="62%" x2="75%" y2="90%" stroke="#10b981" strokeWidth="3" 
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - getSegmentProgress(2)}
                style={{ transition: 'stroke-dashoffset 0.1s linear' }}
              />

              <line x1="74.9%" y1="89.9%" x2="75%" y2="90%" stroke="transparent" strokeWidth="3" markerEnd="url(#arrow-green)" 
                style={{ opacity: getSegmentProgress(2) >= 0.95 ? 1 : 0, transition: 'opacity 0.2s' }}
              />
            </g>
          </svg>

          {/* Nodes */}
          {processSteps.map((step, index) => {
            const isLeft = index % 2 === 0;
            const topPositions = ['10%', '36%', '62%', '90%'];
            
            // Activate node when the scroll progress passes its "starting" point
            // Since progress 0 maps to step 1 (10%), step 1 should be active immediately if progress >= 0.
            // Step 2 (36%) is roughly 1/3 through the range (distance between 10 and 90 is 80. 36 is 26 units in. 26/80 = 0.325)
            // We use simple thresholds based on segment logic (0, 0.33, 0.66, 1.0)
            
            // Logic: 
            // Step 1 active if progress >= 0
            // Step 2 active if progress >= 0.33
            // Step 3 active if progress >= 0.66
            // Step 4 active if progress >= 0.99 (or 1)
            
            const thresholds = [0, 0.33, 0.66, 0.95];
            const isActive = scrollProgress >= thresholds[index];

            return (
              <div 
                key={step.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 w-[300px] flex flex-col items-center text-center gap-4"
                style={{ 
                  left: isLeft ? '25%' : '75%', 
                  top: topPositions[index],
                }}
              >
                {/* Circle */}
                <div 
                  className={`relative shrink-0 w-24 h-24 rounded-full border-4 flex items-center justify-center bg-white shadow-xl z-10 transition-all duration-500
                    ${isActive ? 'border-gfi-leafGreen scale-110' : 'border-gray-100 scale-100 grayscale'}`}
                >
                  <span className="text-3xl">{step.icon}</span>
                  
                  {/* Step Number Badge */}
                  <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gfi-blue text-white flex items-center justify-center font-bold text-sm border-2 border-white transition-transform duration-300 ${isActive ? 'scale-100' : 'scale-0'}`}>
                    {step.id}
                  </div>
                </div>

                {/* Text Content - Always Visible but changes style */}
                <div className={`transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-4'}`}>
                  <h3 className={`text-2xl font-bold mb-2 transition-colors ${isActive ? 'text-gfi-blue' : 'text-gray-400'}`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Layout (Synchronized as well) */}
        <div className="md:hidden relative pl-8 border-l-2 border-gray-100 space-y-12 pb-12">
           {/* Mobile Progress Bar Line */}
           <div 
              className="absolute left-[-2px] top-0 w-1 bg-gfi-leafGreen transition-all duration-100 linear"
              style={{ height: `${scrollProgress * 100}%` }}
           ></div>

           {processSteps.map((step, index) => {
             // Use same thresholds for consistency
             const thresholds = [0, 0.33, 0.66, 0.95];
             const isActive = scrollProgress >= thresholds[index];

             return (
               <div key={step.id} className={`relative transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-4'}`}>
                 {/* Dot on line */}
                 <div className={`absolute -left-[41px] top-0 w-5 h-5 rounded-full border-2 border-white transition-colors duration-300 ${isActive ? 'bg-gfi-leafGreen' : 'bg-gray-200'}`}></div>
                 
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                   <div className="flex items-center gap-4 mb-3">
                     <span className="text-3xl">{step.icon}</span>
                     <h3 className="text-xl font-bold text-gfi-blue">{step.title}</h3>
                   </div>
                   <p className="text-sm text-gray-500">{step.description}</p>
                 </div>
               </div>
             );
           })}
        </div>

      </div>
    </section>
  );
};

export default Process;