import { describe, it, expect } from "vitest";
import { getFormValue } from "../../utils/form";

describe("getFormValue", () => {
    it("retourne la valeur correcte si elle existe", () => {
        const formData = new FormData();
        formData.append("name", "Killian");

        const result = getFormValue(formData, "name");
        expect(result).toBe("Killian");
    });

    it("lance une erreur si le champ est manquant", () => {
        const formData = new FormData();

        expect(() => getFormValue(formData, "age")).toThrow(
            'Missing or invalid form field: "age"'
        );
    });

    it("lance une erreur si le champ est vide ou seulement des espaces", () => {
        const formData = new FormData();
        formData.append("city", "   ");

        expect(() => getFormValue(formData, "city")).toThrow(
            'Missing or invalid form field: "city"'
        );
    });
});
