import { districts, garden } from './districts';

// Each item is anchored at the base of its trunk in district coordinates.
// Its size and position are independent of the scale and pivot of the shops.
type Tree = {
  x: number;
  y: number;
  size: number;
  front?: boolean;
  kind?: 'fir' | 'planter';
};

// These garden walls end at the outside edge of the paintings.
const westGarden: Tree[] = [
  { x: 224, y: 946, size: 1.52 },
  { x: 155, y: 1168, size: 1.38, kind: 'planter' },
];
const eastGarden: Tree[] = [
  { x: 2868, y: 942, size: 1.45 },
  { x: 2894, y: 1178, size: 1.38, kind: 'planter' },
];
const bottomGardens: Tree[] = [
  { x: 226, y: 1730, size: 1.42 },
  { x: 154, y: 1902, size: 1.22, kind: 'planter', front: true },
  { x: 2850, y: 1726, size: 1.4 },
  { x: 2912, y: 1900, size: 1.13, kind: 'planter', front: true },
];

export const streetTrees: Tree[][] = [
  [
    { x: 260, y: 268, size: 1.48 },
    { x: 202, y: 400, size: 1.31, front: true, kind: 'fir' },
    { x: 1318, y: 222, size: 1.26 },
    { x: 1982, y: 225, size: 1.22 },
    { x: 2916, y: 272, size: 1.24 },
    { x: 2872, y: 875, size: 1.24 },
    { x: 2890, y: 1816, size: 1.26 },
    { x: 185, y: 909, size: 1.5 },
    { x: 156, y: 1932, size: 1.48, kind: 'planter', front: true },
  ],
  [
    { x: 283, y: 246, size: 1.38 },
    { x: 154, y: 458, size: 1.6, front: true, kind: 'planter' },
    { x: 2816, y: 245, size: 1.39 },
    { x: 2936, y: 454, size: 1.35, front: true, kind: 'planter' },
    ...eastGarden, ...bottomGardens,
  ],
  [
    { x: 275, y: 236, size: 1.35 },
    { x: 154, y: 452, size: 1.4, front: true, kind: 'planter' },
    { x: 2820, y: 238, size: 1.33 },
    { x: 2942, y: 452, size: 1.4, front: true, kind: 'planter' },
    ...westGarden, ...eastGarden, ...bottomGardens,
  ],
  [
    { x: 262, y: 229, size: 1.24 },
    { x: 156, y: 450, size: 1.42, front: true, kind: 'planter' },
    { x: 2810, y: 239, size: 1.33 },
    { x: 2940, y: 452, size: 1.36, front: true, kind: 'planter' },
    ...westGarden, ...eastGarden, ...bottomGardens,
  ],
];

// Both seasons of the garden have a complete tree in the same spot. Keep
// gaps between the branches transparent so the street shows through them.
const tree = `M730 427 L732 419 729 418 734 410 742 407 750 403
  Q760 383 744 364 L736 359 726 357 730 362 726 365 718 358
  711 357 714 360 708 363 703 361 701 365 696 363 692 366
  689 363 680 366 681 359 675 362 676 355 669 356 672 349
  664 348 670 343 663 344 666 337 673 331 670 327 677 319
  681 319 680 314 691 315 696 310 703 315 709 310
  696 311 699 306 690 309 694 302 700 299 695 297 703 291
  709 291 709 286 716 287 717 282 727 283 731 276 737 277
  741 271 746 273 752 269 757 273 765 271 772 277 778 276
  785 280 784 287 794 288 804 292 802 296 810 298 813 304
  823 310 818 312 825 319 820 321 825 328 819 330
  816 336 807 332 803 338 797 337 796 345 789 344
  785 347 781 344 774 355 Q767 362 781 405 L789 403 795 407 802 407
  807 412 803 412 808 420 804 420 806 427 799 425 792 429
  789 427 782 431 775 429 769 432 761 429 752 427 744 430 741 427 Z
  M740 345 L742 352 753 358 749 347 Z M763 350 L764 354 776 342 770 339 Z`;

// A second, smaller tree has a kerbed planter and a sparser winter crown.
const planter = `M535 285 V263 L544 261 546 261 546 250 539 241 533 240
  528 237 523 239 526 235 534 235 539 238 536 231 529 232 524 231
  517 235 514 233 510 236 507 231 502 233 500 228 503 222
  502 221 507 217 511 217 510 213 517 211 529 209 538 209
  541 211 545 217 548 216 541 205 536 203 529 201 525 203
  522 201 514 202 513 197 517 192 519 188 526 189 528 183
  534 181 538 184 541 176 551 174 558 172 562 175 570 174
  571 181 577 182 580 188 576 190 585 191 589 197 590 203
  585 204 591 211 592 216 587 215 585 220 580 224 589 226
  590 231 583 231 582 235 577 237 573 241 570 238 565 241
  557 251 557 260 566 261 567 271 566 285 Z
  M542 231 L546 226 549 230 549 241 Z M553 242 L560 228 565 228 560 237 Z
  M552 212 L555 216 558 209 553 206 Z`;
const leafyPlanter = `M535 286 V260 H549 V250 L541 242 536 246 533 242
  529 245 524 242 525 235 520 235 518 230 513 228 520 217
  512 208 519 199 524 198 519 191 525 186 522 182 532 177 537 181
  542 174 549 168 555 169 557 164 564 168 571 167 573 175
  581 180 582 186 594 192 589 197 598 205 596 211 601 216
  597 225 600 235 591 238 594 242 586 241 578 247 571 242
  561 252 V260 H575 V286 Z M546 239 L550 243 549 236 Z M559 244 L565 240 560 237 Z`;

export function TreeSprites({ uid, winter }: { uid: string; winter: boolean }) {
  return (
    <defs>
      <filter id={uid + '-tree-edge'} x="-135" y="-211" width="254" height="230" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation=".68" />
      </filter>
      <clipPath id={uid + '-planter-shape'}>
        <path clipRule="evenodd" d={winter ? planter : leafyPlanter} />
      </clipPath>
      <g id={uid + '-planter'} transform={winter ? 'translate(-551 -285)' : 'translate(-555 -286)'}>
        <image width={1536} height={1024} href={winter ? districts[1].winter : districts[1].image}
          clipPath={`url(#${uid}-planter-shape)`} />
      </g>
      <clipPath id={uid + '-branches'}>
        <path clipRule="evenodd" d={tree} />
      </clipPath>
      <g id={uid + '-tree'} transform="translate(-767 -430)">
        <image width={1536} height={1024} href={winter ? garden.winter : garden.image}
          clipPath={`url(#${uid}-branches)`} />
      </g>
      {winter && (
        <>
          <clipPath id={uid + '-fir-shape'}>
            <path d="M568 269 L573 279 583 280 575 288 578 300 589 310
              583 311 603 328 596 329 615 346 605 346 624 368 612 367
              628 385 620 385 636 407 621 405 633 423 608 425 617 439
              602 437 597 455 555 462 535 455 526 446 508 447 517 433
              502 437 515 419 501 422 513 405 501 406 523 382 510 386
              532 361 518 365 540 339 531 341 552 317 544 318
              559 300 561 287 553 280 565 279 Z" />
          </clipPath>
          <g id={uid + '-fir'} transform="translate(-569 -460)">
            <image width={1448} height={1086} href={districts[0].winter} clipPath={`url(#${uid}-fir-shape)`} />
          </g>
        </>
      )}
    </defs>
  );
}

export function StreetTrees({ uid, zones, winter, front = false }: {
  uid: string; zones: number[]; winter: boolean; front?: boolean;
}) {
  return (
    <g data-trees={front ? 'front' : 'back'}>
      {zones.map(zone => (
        <g key={zone} transform={`translate(${districts[zone].x} 0)`}>
          {streetTrees[zone].map(({ x, y, size, front: inFront = false, kind }) => {
            if (inFront !== front) return null;
            const sprite = kind === 'fir' && !winter ? 'tree' : kind ?? 'tree';
            return (
              <g key={x + '-' + y} transform={`translate(${x} ${y}) scale(${size})`}>
                <ellipse cy={-2} rx={kind === 'planter' ? 25 : 46} ry={6} fill="#322735" opacity=".15" />
                <use href={`#${uid}-${sprite}`} filter={`url(#${uid}-tree-edge)`} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}
