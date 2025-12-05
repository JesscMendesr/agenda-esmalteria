import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "status"
})
export class StatusPipe implements PipeTransform {
    transform(value: string): string {
        const statusMap: { [key: string]: string } = {
            ["pendente_confirmacao"]: "Pendente Confirmação",   
    }

    return statusMap[value] || value;
}
}