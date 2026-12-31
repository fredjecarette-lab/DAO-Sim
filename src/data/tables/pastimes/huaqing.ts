import type { PastimeWords } from "../friends/types";

// Hua Qing’s pastime: archery at a target that stays where it is. For three thousand years the pages moved the vase to meet
// her arrow; now nobody does, and she misses, and gets up at dawn to do it again.
export const PASTIME_HUAQING: PastimeWords = {
  kind: "bow",
  title: "Nobody Moves It",
  place: "The terrace, at dawn",
  start: [
    `There is the target. It has been nailed to the post, by my order. You shoot first, villain, and nobody at all is to be kind about it.`,
    `The clouds have been asked not to help. The pages have been sent to breakfast. There is only you, and I, and a cabbage on a stick.`,
    `Stand here, by me. Feel where the wind is. I have forbidden it to stop on my account, and I believe it is rather enjoying itself.`,
    `I missed nine times yesterday before you came. I am telling you so that you may be easy. *She hands you the good bow.* Do begin.`,
  ],
  mid: [
    `Breathe out. It goes on the end of the breath.`,
    `Do not look at me. I am not the target.`,
    `That one had a mind of its own. I respect that.`,
    `A duck has just revised its opinion of us.`,
    `Lower. You are aiming at a province.`,
    `The string has caught my sleeve again. Nobody saw. You saw.`,
    `Again. I could do this until the audience bell.`,
  ],
  splendid: [
    `Dead centre! And it had not moved! *She walks all the way down to put her finger on the place.* I had to be certain. They used to have such quick feet. Oh, well shot, villain. That is a *real* one.`,
    `I have been applauded for that shot some forty thousand times, and I never saw it done till now. *She’s clapping, by herself, in her gloves, on an empty terrace.*`,
    `Straight through the cabbage. You will stand there while I look at it from here. And then from there. I have waited a very long time for something to be exactly where it seemed.`,
  ],
  fair: [
    `Two in the straw and one in the balustrade. That is what they call ‘close’, I understand. I had never been close. One was always told that one had hit it.`,
    `Respectable. The cabbage has been frightened, at least. We will let it think things over while we have our tea.`,
    `You are pulling to the left, as I do. Let us say that the post is a little to the right, villain. We need not tell the post.`,
  ],
  poor: [
    `We have shot a hat. It was upon a peg, and it is Lü’s. *Her mouth is under the strictest control.* He will object to it. I shall say that it was moving at the time.`,
    `Nothing. Not so much as a leaf. *She breathes in the cold air as though it were a present.* Is it not marvellous? We truly are as bad as this, and the sun has come up all the same.`,
  ],
  talks: [
    {
      id: "huaqing_p_vase",
      line: `It was a vase, before. It stood on the wall there. I shot at it every morning of my reign, and never missed. And one day I happened to sneeze as I let go, and the arrow went straight up. And I *still* hit it, villain. The boy had run twenty yards, with the thing held over his head.`,
      replies: [
        { say: "Did he catch it?", back: `In the neck of the vase. He was beaming. I gave him a gold piece, and came indoors, and sat down upon the floor of the wardrobe. *She flexes the bowstring with one finger.* All of it, you see. I was going back through all of it.`, later: `I sent for the boy who used to carry the vase. He is a grandfather, of course. He showed me how he did it. He is seventy-four, villain, and he can still go like a hare.` },
        { say: "They meant it kindly.", back: `They did. That is what makes it so difficult to be angry with. *She is choosing an arrow as one chooses a word.* Not one of them thought that I would like to know. I do not think that I had ever given them cause to.` },
      ],
    },
    {
      id: "huaqing_p_score",
      line: `I keep the score myself now, in this little book. Lü offered a clerk. I looked back through the clerk’s one. It has a column headed ‘Hit’ and a column headed ‘Wind’. *She turns a page with some pride.* Mine has a great many noughts. Look. I drew that one with a face.`,
      replies: [
        { say: "Which was your first real hit?", back: `The ninth of last month. It was the edge of the straw, and it fell out directly. *She has pressed a leaf there, to mark the place.* I did not shout for anybody. I went and sat down opposite to it with my tea.`, later: `I have filled the little book. Two hundred and six misses in the last month. I have had it bound in white, and placed among the Annals, between two victories.` },
        { say: "Put mine in as well.", back: `I have been. You are on the left-hand pages. *She isn’t quick enough with her glove, and you see that someone has drawn in a small scowling figure, and a very large bow.* That is purely for identification.` },
      ],
    },
    {
      id: "huaqing_p_cabbage",
      line: `The gardener brings a cabbage up to me each morning. I had supposed that he had some system. I asked him how he chose it. He took off his hat, and he said, ‘It’s the one I’m crossest with, Majesty.’ I have thought about that man all day.`,
      replies: [
        { say: "What had this one done?", back: `It had bolted. *She regards it, down the length of the terrace, with a judge’s attention.* He says that he gave it every advantage. I told him that I had had governors like that. We stood there for some time, he and I, being cross with a cabbage.`, later: `The gardener was not cross with anything today. He looked for me along three rows. We have had to shoot at a turnip, on suspicion.` },
        { say: "Who’d you put up there?", back: `I had a list. I went over it in bed. And in the end I found that I had come right round to a minister who had once told me that I was looking well. *She draws, and lets it go, and misses by a yard.* He had meant it, I now think.` },
      ],
    },
    {
      id: "huaqing_p_mornings",
      line: `I was taught to shoot by my uncle, behind the drying sheds. He was a drunkard, and he shot like an angel. He used to say, ‘Don’t mind the mark, girl. Mind your feet, and your breakfast.’ I had a proper master for it afterwards. He never mentioned breakfast.`,
      replies: [
        { say: "Then let’s have breakfast first.", back: `First? Before we have earned it? *She looks at the bow, and at the covered dish that you’ve got behind your back.* My uncle was carried home most evenings on a gate, villain. I do not know that he should be allowed to set the policy. ...Is that *egg*?`, later: `I have shot better on an egg. I have been keeping a record. I am sorry that I cannot tell my uncle. He would have asked for a loan.` },
        { say: "Show me how he stood.", back: `Like this. *The spine goes, and then one hip, and she’s standing there in the dawn, in white brocade, like a man outside a tavern. She shoots. It hits.* Good heavens. *She doesn’t dare to straighten up.* Villain, do not make me laugh. I think that I have got it.` },
      ],
    },
    {
      id: "huaqing_p_wind",
      line: `I could make it stop, you know. The wind. I have only to put up a finger. I was standing here this morning, with a good arrow on the string, and it was gusting from the side, and I put that hand behind my back, and I held on to it with the other. And then I could not shoot.`,
      replies: [
        { say: "You could have asked me for a hand.", back: `I am asking. *She turns her back to you, and there it is, the one finger, held fast in her other fist.* Take charge of that. Do not let it up, whatever I say. *You take it. It’s cold.* Now I have no hands at all, villain. I had not thought this through.`, later: `The wind had my hat this morning. All the way to the lower garden. I watched it go. I kept my hands in my sleeves, and I have not felt so well since the spring.` },
        { say: "Shoot with it. Use the gust.", back: `*With* it? One has always given it orders. *She wets a finger, and holds it up; and for once in her life it’s only to see.* A little to the right, then. As though one were stepping onto a ferry. *The arrow goes off curving, and she lets out her breath.* Oh, that was *handsome*. It was nowhere near.` },
      ],
    },
    {
      id: "huaqing_p_lookon",
      line: `We have been observed. There are four pages, a cook, and the Deputy Minister of Tides, behind that hedge. They come every day. I had thought that they were hoping to see me hit it. I have now overheard them. They have a *wager* on it, villain. They are hoping for the lamp.`,
      replies: [
        { say: "How much on the lamp?", back: `Four silver, and a pie. *She has picked out an arrow. She takes her time about it. She sights, very carefully indeed, at a point some way to the left of the cabbage.* I should not like them to think me remote, villain.`, later: `I hit the lamp. I am told that the cook wept. He came out from the hedge with half of the pie, on a good plate, and we none of us referred to it.` },
        { say: "Ask them to come out.", back: `They would bow. They would say how close it was. *She lowers the bow, and her voice.* Behind the hedge that cook said, ‘Ooh, she’s *rotten*.’ With such relish. I would not lose that for the world. Miss again, villain. Give them their money’s worth.` },
      ],
    },
  ],
};
