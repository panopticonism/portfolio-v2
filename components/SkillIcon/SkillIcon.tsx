import type { Skill } from "lib/site";

type SkillIconProps = { icon?: Skill["icon"]; size: number };

/** Logo of a tool. Decorative: the tool's name is always written next to it. */
const SkillIcon = ({ icon: Icon, size }: SkillIconProps) => {
  if (!Icon) return null;

  return typeof Icon === "string" ? (
    <img src={Icon} alt="" height={size} loading="lazy" decoding="async" />
  ) : (
    <Icon width={size} height={size} />
  );
};

export default SkillIcon;
