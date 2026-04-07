class Algorithm {
    perform() {
        console.log("Algorithm");
    }
}

class AlgorithmRunner {
    run(algorithm) {
        if (!algorithm) {
            console.log("no algorithm provided")
        }

        if (!(algorithm instanceof Algorithm)) {
            console.log("algorithm is not instance of Algorithm");
        }

        algorithm.perform();
    }
}

export { Algorithm, AlgorithmRunner }