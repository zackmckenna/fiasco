import type { Playset } from '../types';

export const playsets: Playset[] = [
  {
    id: 'main-street',
    name: 'Main Street',
    description: 'Small town America where everyone knows everyone',
    relationships: [
      { name: 'Family', options: ['Parent/child', 'Siblings', 'Cousins', 'Distant relatives', 'In-laws', 'Black sheep'] },
      { name: 'Work', options: ['Boss/employee', 'Coworkers', 'Contractor/client', 'Rivals', 'Partners', 'Mentor/student'] },
      { name: 'Friendship', options: ['Best friends since childhood', 'Drinking buddies', 'Neighbors', 'Church friends', 'Former friends', 'Online friends who just met'] },
      { name: 'Romance', options: ['Current spouses', 'Exes', 'Secret lovers', 'Unrequited crush', 'One night stand', 'High school sweethearts reunited'] },
      { name: 'Crime', options: ['Drug dealer/buyer', 'Partners in crime', 'Blackmailer/victim', 'Con artist/mark', 'Thieves', 'Fence/supplier'] },
      { name: 'Community', options: ['Teacher/parent', 'Coach/player', 'Cop/civilian', 'Clergy/parishioner', 'Mayor/citizen', 'Rivals for local position'] },
    ],
    needs: [
      { name: 'To get out', options: ['...of this dead-end job', '...of this town', '...of this marriage', '...of debt', '...of trouble', '...of your parents house'] },
      { name: 'To get even', options: ['...with the one who ruined your life', '...with an old rival', '...with the system', '...with your ex', '...with your family', '...with the cops'] },
      { name: 'To get rich', options: ['...through a scheme', '...through inheritance', '...through blackmail', '...through theft', '...by marrying well', '...through fraud'] },
      { name: 'To get respect', options: ['...from your family', '...in this town', '...at work', '...from the one you love', '...that you deserve', '...by any means necessary'] },
      { name: 'To get the truth', options: ['...about the accident', '...about your birth', '...about the money', '...about what really happened', '...about them', '...about yourself'] },
      { name: 'To get laid', options: ['...by someone new', '...by your ex', '...by someone forbidden', '...by someone famous', '...one last time', '...by anyone at this point'] },
    ],
    locations: [
      { name: 'Main Street', options: ['The diner', 'The bank', 'Town hall', 'The pharmacy', "The lawyer's office", 'The empty storefront'] },
      { name: 'Around town', options: ['The high school', 'The hospital', 'The church', 'The cemetery', 'The factory', 'The trailer park'] },
      { name: 'Out of town', options: ['The lake', 'The old quarry', 'The highway rest stop', 'The state park', 'The county line', 'Across the river'] },
      { name: 'Homes', options: ['The nicest house in town', 'A foreclosed home', 'An apartment above a store', 'The old family homestead', 'A basement apartment', 'A brand new development'] },
      { name: 'Night spots', options: ['The bar', 'The motel', 'The strip club', 'The VFW hall', 'The bowling alley', 'Under the bleachers'] },
      { name: 'Work', options: ['The garage', 'The farm', 'The construction site', 'The office park', 'The warehouse', 'The slaughterhouse'] },
    ],
    objects: [
      { name: 'Weapons', options: ['Grandpas shotgun', 'A baseball bat', 'A hunting knife', 'Rat poison', 'A length of rope', "Dad's service pistol"] },
      { name: 'Information', options: ['A damning photo', 'A secret recording', 'A stack of letters', 'A diary', 'Account records', 'A birth certificate'] },
      { name: 'Valuables', options: ['A wedding ring', 'Cash in a paper bag', 'A classic car', 'Coin collection', 'A winning lottery ticket', 'Insurance policy'] },
      { name: 'Transportation', options: ['A pickup truck', 'A motorcycle', 'A boat', 'An RV', 'A company van', 'A school bus'] },
      { name: 'Sentimental', options: ['Childhood photos', 'A trophy', "Mom's ashes", 'A family bible', 'War medals', 'Class ring'] },
      { name: 'Contraband', options: ['A bag of pills', 'A kilo of cocaine', 'Stolen goods', 'A forged document', 'Illegal fireworks', 'A body'] },
    ],
  },
  {
    id: 'boomtown',
    name: 'Boomtown',
    description: 'The wild west: gold, guns, and greed',
    relationships: [
      { name: 'Family', options: ['Parent/child', 'Siblings', 'Cousins from back East', 'In-laws', 'Adopted family', 'Estranged kin'] },
      { name: 'Romance', options: ['Husband/wife', 'Secret lovers', 'Mail-order arrangement', 'Unrequited', 'Former sweethearts', 'Rivals for affection'] },
      { name: 'Work', options: ['Employer/employee', 'Partners', 'Rivals in business', 'Debtor/creditor', 'Claim partners', 'Supplier/customer'] },
      { name: 'Crime', options: ['Outlaw/accomplice', 'Fence/thief', 'Blackmailer/victim', 'Witness/criminal', 'Former gang', 'Hunter/hunted'] },
      { name: 'Community', options: ['Preacher/sinner', 'Sheriff/deputy', 'Doctor/patient', 'Teacher/student', 'Politician/constituent', 'Entertainer/audience'] },
      { name: 'The Past', options: ['War buddies', 'Former enemies', 'Shared a tragedy', 'Grew up together', 'Met on the trail', 'Saved each others lives'] },
    ],
    needs: [
      { name: 'To get rich', options: ['...through a big strike', '...through swindling', '...through theft', '...by finding the lost mine', '...by any means', '...one more time'] },
      { name: 'To get out', options: ['...of this lawless town', '...of a bad deal', '...before they find you', '...of debt', '...of this life', '...before its too late'] },
      { name: 'To get even', options: ['...with the ones who wronged you', '...with the law', '...with your family', '...with fate', '...before you die', '...no matter the cost'] },
      { name: 'To get respect', options: ['...from the town', '...from your family', '...through fear', '...by proving yourself', '...that you earned', '...from yourself'] },
      { name: 'To get the truth', options: ['...about the massacre', '...about your kin', '...about the gold', '...about that night', '...before its buried forever', '...even if it hurts'] },
      { name: 'To get away with', options: ['...murder', '...robbery', '...betrayal', '...your past', '...what you did to them', '...starting over'] },
    ],
    locations: [
      { name: 'Main Street', options: ['The saloon', 'The general store', 'The sheriffs office', 'The bank', 'The hotel', 'The undertakers'] },
      { name: 'The Edge of Town', options: ['The livery stable', 'The blacksmith', 'Chinatown', 'The brothel', 'Boot Hill', 'The gallows'] },
      { name: 'In the Wilderness', options: ['The gold claim', 'An abandoned mine', 'Indian territory', 'A hidden canyon', 'The mountain pass', 'The desert'] },
      { name: 'Homes', options: ['A grand Victorian', 'A modest cabin', 'Above the saloon', 'A tent city', 'A homestead', 'A cave hideout'] },
      { name: 'Traveling', options: ['The stagecoach', 'The railroad camp', 'A wagon train', 'On horseback', 'A riverboat', 'Lost on the trail'] },
      { name: 'Secret Places', options: ['Behind the altar', 'In the mine shaft', 'Under the floorboards', 'In the safe', 'Across the border', 'In the past'] },
    ],
    objects: [
      { name: 'Weapons', options: ['A six-shooter', 'A rifle', 'Dynamite', 'A Bowie knife', 'A derringer', 'Bare knuckles'] },
      { name: 'Valuables', options: ['A gold nugget', 'A land deed', 'A strongbox', 'Claim papers', 'A map', 'A bag of coins'] },
      { name: 'Transportation', options: ['A fine horse', 'A stagecoach', 'A mule', 'A wagon', 'A stolen mount', 'Railroad tickets'] },
      { name: 'Information', options: ['A wanted poster', 'A telegram', 'A photograph', 'A ledger', 'A letter from home', 'A confession'] },
      { name: 'Sentimental', options: ['A locket', 'A family bible', 'A tattered flag', 'War medals', 'A wedding ring', 'A childs toy'] },
      { name: 'Contraband', options: ['Stolen gold', 'Whiskey', 'Opium', 'Counterfeit bills', 'A scalp', 'A body'] },
    ],
  },
];

export function getPlayset(id: string): Playset | undefined {
  return playsets.find(p => p.id === id);
}
