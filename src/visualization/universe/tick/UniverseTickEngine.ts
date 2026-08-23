export interface TickResult {


    readonly delta:

        number;



    readonly updatedAt:

        Date;


}



export class UniverseTickEngine {



    private lastTime =

        Date.now();





    public tick(): TickResult {



        const now =

            Date.now();



        const elapsedMilliseconds =

            now - this.lastTime;



        const delta =

            elapsedMilliseconds > 0

                ? elapsedMilliseconds / 1000

                : 0.001;



        this.lastTime = now;



        return {


            delta,


            updatedAt:

                new Date(now)


        };


    }



    public reset(): void {


        this.lastTime =

            Date.now();


    }


}