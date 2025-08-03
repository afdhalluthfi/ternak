import {
  FileText,
  Headphones,
  Leaf,
  BarChart3,
  Users,
  Camera,
  Heart,
  Award,
} from "lucide-react";

export function ServicesGrid() {
  const services = [
    {
      icon: FileText,
      label: "Artikel",
      subtitle: "Tips & panduan",
    },
    {
      icon: Headphones,
      label: "Customer Service",
      subtitle: "Bantuan 24/7",
    },
    {
      icon: Leaf,
      label: "Kehijauan",
      subtitle: "Program ramah lingkungan",
    },
    {
      icon: BarChart3,
      label: "Analisis Pasar",
      subtitle: "Laporan harga",
    },
    {
      icon: Users,
      label: "Komunitas",
      subtitle: "Forum peternak",
    },
    {
      icon: Camera,
      label: "Galeri Domba",
      subtitle: "Foto ternak Anda",
    },
    {
      icon: Heart,
      label: "Kesehatan Ternak",
      subtitle: "Monitor kesehatan",
    },
    {
      icon: Award,
      label: "Sertifikat",
      subtitle: "Dokumen legal",
    },
  ];

  return (
    <div className="px-4 mt-6 pb-6">
      <h3 className="font-semibold text-gray-900 mb-4">
        Layanan Lainnya
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {services.map((service, index) => (
          <button
            key={index}
            className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
              <service.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm">
                {service.label}
              </p>
              <p className="text-gray-500 text-xs">
                {service.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}