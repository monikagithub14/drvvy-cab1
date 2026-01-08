export default function HowItWorksCard({
  id,
  img,
  title,
  desc,
  className = "",
}) {
  return (
    <div className={`relative bg-white shadow-lg rounded-xl p-6 ${className}`}>
      <span className="absolute top-4 left-4 text-3xl font-bold text-gray-200">
        {id}
      </span>

      <img src={img} alt={title} className="mx-auto h-32 object-cover" />

      <h3 className="font-semibold text-lg mt-4">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{desc}</p>
    </div>
  );
}
