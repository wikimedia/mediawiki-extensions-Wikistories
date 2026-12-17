jest.mock( 'data.json', () => ( {} ), { virtual: true } );

const storyModule = require( '../../../../resources/ext.wikistories.builder/store/story.js' );

describe( 'story Vuex module', () => {
	it( 'exists', () => {
		expect( storyModule ).toBeDefined();
	} );
} );
