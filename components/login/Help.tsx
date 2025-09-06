import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";

export default function Help() {
  return (
    <Card className="border-gabon-green/20">
      <CardHeader className="pb-3">
        <CardDescription className="text-center font-medium">
          Besoin d'aide ?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-gray-600">
        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <span>Support technique :</span>
            <a
              href="tel:+24101234567"
              className="text-gabon-green hover:underline font-medium"
            >
              +241 01 23 45 67
            </a>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <span>Email support :</span>
            <a
              href="mailto:support@mairie-libreville.ga"
              className="text-gabon-green hover:underline font-medium"
            >
              support@mairie-libreville.ga
            </a>
          </div>
        </div>

        <div className="text-center pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Compte géré par les services informatiques de la Mairie
          </p>
        </div>
      </CardContent>
    </Card>
  );
}