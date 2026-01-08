export interface SearchResultsType {
    data: {
      rates: Array<{
        points: Array<{
          id: string;
          rateId: string;
          location: {
            id: string;
            name: string;
            country: string;
            lat: number;
            lng: number;
            code: string;
            inaccessible: boolean;
            pointType: string;
            dry: boolean;
          };
          shippingType: string;
          provider: string;
          providerLogo: string;
          loads: Array<{
            unit: string;
            amount: string;
          }>;
          routeTariff: Array<{
            name: string;
            price: number;
            currency: string;
          }>;
          co2: {
            amount: number;
            price: number;
          };
          transitTime: {
            route: number | null;
          };
          owner: {
            profileId: number;
            companyId: number;
            fullName: string;
            companyName: string;
            country: string;
            role: {
              id: string;
              name: string;
              slug: string;
            };
            avatar: string;
          };
          distance: string | null;
          totalPrice: number;
          totalCurrency: string;
          terms: string;
        }>;
        general: {
          shipmentId: string;
          validityFrom: string;
          validityTo: string;
          individual: boolean;
          totalPrice: number;
          totalCurrency: string;
          totalTransitTime: number;
          totalCo2: {
            amount: number;
            price: number;
          };
          dfaRate: boolean;
          alternative: boolean;
          expired: boolean;
          spaceGuarantee: boolean;
          spot: boolean;
          indicative: boolean;
          rateOwner: boolean;
          queryShippingType: string;
        };
      }>;
    };
  }