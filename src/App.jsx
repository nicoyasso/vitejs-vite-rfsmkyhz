import React from "react";

export default function RetiroVoluntarioApp() {
  const [nombre, setNombre] = React.useState("");
  const [legajo, setLegajo] = React.useState("");
  const [fechaIngreso, setFechaIngreso] = React.useState("");
  const [sueldo, setSueldo] = React.useState("");

  const calcularAntiguedad = () => {
    if (!fechaIngreso) return { anios: 0, meses: 0, computados: 0 };

    const ingreso = new Date(fechaIngreso);
    const hoy = new Date();

    let anios = hoy.getFullYear() - ingreso.getFullYear();
    let meses = hoy.getMonth() - ingreso.getMonth();

    if (meses < 0) {
      anios--;
      meses += 12;
    }

    let computados = anios;

    if (meses > 3) {
      computados += 1;
    }

    return { anios, meses, computados };
  };

  const obtenerCuotas = (anios) => {
    if (anios >= 1 && anios <= 4) return 3;
    if (anios >= 5 && anios <= 7) return 6;
    if (anios >= 8 && anios <= 11) return 9;
    if (anios >= 12) return 12;
    return 0;
  };

  const obtenerSueldosExtra = (anios) => {
    return anios >= 10 ? 3 : 2;
  };

  const formatMoney = (value) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value || 0);
  };

  const antiguedad = calcularAntiguedad();

  const sueldoNumero = Number(sueldo) || 0;

  const base = antiguedad.computados * sueldoNumero;

  const adicional10 = base * 0.1;

  const sueldosExtra =
    obtenerSueldosExtra(antiguedad.computados) * sueldoNumero;

  const totalSinSalud = base + adicional10 + sueldosExtra;

  const cuotas = obtenerCuotas(antiguedad.computados);

  const cuotaBase = cuotas > 0 ? totalSinSalud / cuotas : 0;

  const coberturaSalud = sueldoNumero * 0.09;

  const cuotaFinal = cuotaBase + coberturaSalud;

  const totalFinal = cuotaFinal * cuotas;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Simulador de Retiro Voluntario
          </h1>

          <p className="text-slate-500 mb-6">
            Plan de Acuerdo de Egreso 2026
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Nombre y apellido
              </label>

              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
                placeholder="Juan Pérez"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Legajo
              </label>

              <input
                type="text"
                value={legajo}
                onChange={(e) => setLegajo(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
                placeholder="12345"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Fecha de ingreso
              </label>

              <input
                type="date"
                value={fechaIngreso}
                onChange={(e) => setFechaIngreso(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Última remuneración bruta mensual
              </label>

              <input
                type="number"
                value={sueldo}
                onChange={(e) => setSueldo(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
                placeholder="2500000"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Resultado del ofrecimiento
          </h2>

          <div className="space-y-4">
            <div className="bg-slate-100 rounded-2xl p-4">
              <p className="text-sm text-slate-500">Empleado</p>

              <p className="font-semibold text-lg">{nombre || "-"}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-500">Legajo</p>

                <p className="font-semibold text-lg">{legajo || "-"}</p>
              </div>

              <div className="bg-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-500">
                  Antigüedad computada
                </p>

                <p className="font-semibold text-lg">
                  {antiguedad.computados} años
                </p>
              </div>
            </div>

            <div className="border rounded-2xl overflow-hidden">
              <div className="flex justify-between p-4 border-b">
                <span>Base indemnizatoria</span>

                <span className="font-semibold">
                  {formatMoney(base)}
                </span>
              </div>

              <div className="flex justify-between p-4 border-b">
                <span>Adicional 10%</span>

                <span className="font-semibold">
                  {formatMoney(adicional10)}
                </span>
              </div>

              <div className="flex justify-between p-4 border-b">
                <span>Sueldos adicionales</span>

                <span className="font-semibold">
                  {formatMoney(sueldosExtra)}
                </span>
              </div>

              <div className="flex justify-between p-4 border-b">
                <span>9% Cobertura salud por cuota</span>

                <span className="font-semibold">
                  {formatMoney(coberturaSalud)}
                </span>
              </div>

              <div className="flex justify-between p-4 border-b bg-slate-50">
                <span>Cantidad de cuotas</span>

                <span className="font-semibold">{cuotas}</span>
              </div>

              <div className="flex justify-between p-4 border-b bg-slate-50">
                <span>Valor de cada cuota</span>

                <span className="font-semibold">
                  {formatMoney(cuotaFinal)}
                </span>
              </div>

              <div className="flex justify-between p-5 bg-green-600 text-white text-xl font-bold">
                <span>Total ofrecimiento</span>

                <span>{formatMoney(totalFinal)}</span>
              </div>
            </div>

            <div className="bg-amber-100 border border-amber-300 rounded-2xl p-4 text-sm text-amber-900">
              <p>
                La antigüedad computa un año adicional cuando la fracción
                supera los 3 meses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}