import { ImageWithZoom } from './ImageWithZoom';

export function TeamCard({ member }) {
  return (
    <article className="group flex flex-col">
      <ImageWithZoom
        src={member.image.src}
        alt={member.image.alt}
        aspectClassName="aspect-[4/5]"
        className="border border-espresso/10"
      />
      <div className="pt-5">
        <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-espresso leading-snug">
          {member.name}
        </h3>
        <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-caramel">
          {member.role}
        </p>
        {member.bio && (
          <p className="mt-3 text-sm text-mist leading-relaxed">
            {member.bio}
          </p>
        )}
      </div>
    </article>
  );
}

