export class OrbitAnimator {

    private readonly angles =
        new Map<string, number>();

    public update(
        id: string,
        delta: number,
        initialAngle: number = 0
    ): number {

        let angle =
            this.angles.get(id);

        if(angle === undefined){

            angle =
                initialAngle;

        }

        angle += delta;

        angle =
            angle %
            (Math.PI * 2);

        this.angles.set(
            id,
            angle
        );

        return angle;

    }

    public getAngle(
        id: string
    ): number {

        return (
            this.angles.get(id) ??
            0
        );

    }

    public reset(
        id?: string
    ): void {

        if(id){

            this.angles.delete(
                id
            );

            return;

        }

        this.angles.clear();

    }

}