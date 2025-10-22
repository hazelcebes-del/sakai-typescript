import { createApiService } from "./serviceFactory";

export interface TemplateData {
  id: string;
  name: string;
}

export interface TemplateH1Detail {
  dealerFilter?: string;
  salesDateStartFilter?: Date;
  salesDateEndFilter?: Date;
  occupationFilter?: string;
  motorSeriesFilter?: string;
  provinceFilter?: string;
  cityFilter?: string;
  districtFilter?: string;
  expenseFilter?: string;
  bulanSelesaiKreditFilter?: Date;
  fincoyFilter?: string;
  bersediaFilter?: boolean;
  minProbabilityFilter?: string;
  maxProbabilityFilter?: string;
}

class TemplateService {
  private async endpoint(type: string) {
    if (type == "h1") {
      return await createApiService<any>("TemplateH1");
    } else if (type == "h23") {
      return await createApiService<any>("TemplateH23");
    }

    return null;
  }

  async get(type: string) {
    const endpoint = await this.endpoint(type);
    return await endpoint?.customGet<TemplateData[]>("List");
    
  }

  async detail(type: string, id: number) {
    const endpoint = await this.endpoint(type);
    return await endpoint?.customGet(`/${id}`);
  }

  async create(type: string, data: any) {
    const endpoint = await this.endpoint(type);
    return await endpoint?.customPost<any>("", data);
  }

  async delete(type: string, id: string) {
    const endpoint = await this.endpoint(type);
    return await endpoint?.delete(id);
  }
}

export default new TemplateService();
