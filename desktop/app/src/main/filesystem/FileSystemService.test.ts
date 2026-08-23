import { describe, expect, it } from "vitest";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FileSystemService } from "./FileSystemService.js";

describe("FileSystemService.readFile", () => {

    it("reads UTF-8 text correctly", async () => {

        const directory =
            await mkdtemp(
                join(tmpdir(), "ackios-fs-")
            );

        const path =
            join(directory, "utf8.txt");

        const expected =
            "ACKIOS UTF-8 test — Привет";

        await writeFile(
            path,
            expected,
            "utf8"
        );

        const service =
            new FileSystemService();

        const actual =
            await service.readFile(path);

        expect(actual).toBe(expected);

    });

    it("reads UTF-16 LE text correctly", async () => {

        const directory =
            await mkdtemp(
                join(tmpdir(), "ackios-fs-")
            );

        const path =
            join(directory, "utf16.txt");

        const expected =
            "ACKIOS UTF-16 test — Привет";

        const buffer =
            Buffer.from(
                "\uFEFF" + expected,
                "utf16le"
            );

        await writeFile(
            path,
            buffer
        );

        const service =
            new FileSystemService();

        const actual =
            await service.readFile(path);

        expect(actual).toBe(expected);

    });

});
