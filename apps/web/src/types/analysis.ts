export interface AnalysisResult {
  id: string;
  created_at: string;

  property: {
    acreage: number;
  };

  classification: {
    vegetation: string;
    terrain: string;
    accessibility: string;
  };

  work: {
    difficulty: string;

    hours: {
      min: number;
      max: number;
      adjusted: number;
    };

    crew: {
      size: number;
      assumption: string;
    };
  };

  cost: {
    currency: string;

    total: {
      min: number;
      max: number;
      estimated: number;
    };

    per_acre: {
      min: number;
      max: number;
      estimated: number;
    };

    drivers: {
      label: string;
      impact: string;
      severity: string;
    }[];

    baseline: {
      per_acre: number;
      explanation: string;
    };
  };

  risk: {
    factors: {
      label: string;
      consequence: string;
      severity: string;
    }[];

    non_linear_flags: string[];

    disclaimer: string;
  };

  insight: {
    summary: string;

    recommendation: {
      action: string;
      rationale: string;
    };
  };

  confidence: {
    level: string;

    breakdown: {
      geometry: {
        level: string;
        note: string;
      };

      site: {
        level: string;
        note: string;
      };

      model: {
        level: string;
        note: string;
      };
    };

    disclaimer: string;
  };
}