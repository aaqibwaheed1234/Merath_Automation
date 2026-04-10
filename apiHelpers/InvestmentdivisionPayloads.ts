export interface SummaryItem {
    broker_name: string;
    sub_category: string;
    heir_name: string;
    social_id: string;
    total_divisible_shares_quantity: number;
    total_non_divisible_shares_quantity: string;
}

export interface InvestmentItem {
    portfolio_number: string;
    total_non_divisible_shares: number;
}

export interface InvestmentDivisionResponse {
    code: number;
    result: {
        liquidation_approval: string;
        estate_division: {
            division_id: string;
        };
        investment_list: InvestmentItem[];
        Summary: SummaryItem[];
    }[];
}

// Captured for future APIs
export let capturedDivisionId: string | null = null;
export let capturedPortfolioNumbers: string[] = [];
export let capturedSocialIds: string[] = [];

export function storeInvestmentResponse(response: InvestmentDivisionResponse) {
    const result = response.result[0];

    // Store division_id
    capturedDivisionId = result.estate_division.division_id;

    // Store all portfolio numbers dynamically
    capturedPortfolioNumbers = result.investment_list.map(
        (item) => item.portfolio_number
    );

    // Store all social IDs from Summary dynamically
    capturedSocialIds = result.Summary.map(
        (item) => item.social_id
    );
}