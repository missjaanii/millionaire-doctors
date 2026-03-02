import Container from "@/components/ui/container";

const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Kolkata",
  "Jaipur",
  "Lucknow",
];

export default function LogoCloud() {
  return (
    <section className="bg-white py-8 border-b border-gray-100">
      <Container>
        <p className="text-center text-sm text-gray-400 mb-6 uppercase tracking-wide font-medium">
          Trusted by leading clinics across India
        </p>
        <div className="overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...cities, ...cities].map((city, i) => (
              <div
                key={i}
                className="mx-8 flex items-center gap-2 text-gray-300 hover:text-navy transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-400">
                  {city.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-sm font-medium">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
