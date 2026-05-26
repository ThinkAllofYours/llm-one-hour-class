import { CustomEase } from "gsap/CustomEase";

export function defineCustomEases() {
  CustomEase.create("punch", "0.16,1.3,0.3,1");
  CustomEase.create("snap", "0.85,0,0.15,1");
  CustomEase.create("overshoot", "0.4,2.1,0.3,1");
  CustomEase.create("smoothOut", "0.22,1,0.36,1");
}

export const ease = {
  punch: "punch",
  snap: "snap",
  overshoot: "overshoot",
  smoothOut: "smoothOut",
};
