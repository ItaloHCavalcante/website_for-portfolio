import { profile } from "../../data/profile";
export function Space() {
  return (
    <div className="space" aria-hidden={!profile.photo}>
      <div className="face">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={profile.name}
            fetchPriority="high"
            className="size-full rounded-[20%] object-cover"
          />
        ) : (
          <span className="mark">IH</span>
        )}
      </div>
    </div>
  );
}
