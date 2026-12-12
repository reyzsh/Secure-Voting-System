const Demo = {
    getUser() {
        return JSON.parse(
            sessionStorage.getItem('demoUser') || 'null'
        );
    },

    login() {
        const user = {
            id: 'demo-user',
            firstName: 'Demo',
            lastName: 'Voter',
            username: 'demo'
        };

        sessionStorage.setItem(
            'demoUser',
            JSON.stringify(user)
        );

        sessionStorage.removeItem('demoVote');

        window.location.href = './voting.html';
    },

    getVote() {
        return sessionStorage.getItem('demoVote');
    },

    vote(partyId) {
        if (!this.getUser()) {
            throw new Error('Start a demo session first.');
        }

        const validParties = [
            'bjp', 'congress', 'aap',
            'samajwadi', 'bsp', 'npp'
        ];

        if (!validParties.includes(partyId)) {
            throw new Error('Invalid party selection.');
        }

        if (this.getVote()) {
            throw new Error('You have already voted.');
        }

        sessionStorage.setItem('demoVote', partyId);

        window.location.href = './thank-you.html';
    },

    logout() {
        sessionStorage.removeItem('demoUser');
        sessionStorage.removeItem('demoVote');

        window.location.href = './index.html';
    }
};