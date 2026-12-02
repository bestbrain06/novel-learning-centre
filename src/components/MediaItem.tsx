type Props = {
  title: string;
  text: string;
  image: string;
  aspect?: string;
  focus?: string;
};

export default function MediaItem({
  title,
  text,
  image,
  aspect = "aspect-4/3",
  focus = "object-center",
}: Props) {
  return (
    <article>
      <div className={`${aspect} overflow-hidden rounded-lg`}>
        <img
          src={image}
          alt={title}
          className={`h-full w-full object-cover ${focus}`}
        />
      </div>
      <h3 className="mt-5 text-xl lg:text-2xl">{title}</h3>
      <p className="mt-2 text-muted lg:text-lg">{text}</p>
    </article>
  );
}
