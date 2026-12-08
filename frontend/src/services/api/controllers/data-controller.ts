import { dataDto } from "@/types/data/data.type";
import {api} from "..";

export const exController = {
    data: () => {
        return api.get<dataDto[]>('/hh')
    }
}