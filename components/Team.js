import React, { Component } from 'react';
import { View, StyleSheet, Image, Animated, PanResponder, Dimensions, Button} from 'react-native';
import PropTypes from 'prop-types';

class Team extends Component {
    static propTypes = {
        teamInfo: PropTypes.array.isRequired,
        handleRatingPress: PropTypes.func.isRequired,
    }

    state = {
        teamIndexOne : 0,
        teamIndexTwo : 1,
        teamsRating :[1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600],
    }

    imageXPosition = new Animated.Value(0);
    imageYPosition = new Animated.Value(0);


    handleImagePanResponder = (imagePosition, teamSelected) => PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove:(evt, gs) => {
         imagePosition.setValue(gs.dx);
        },
        onPanResponderRelease:(evt, gs) => {
            const width = Dimensions.get('window').width;
         if(Math.abs(gs.dx) > width * 0.4) {
             const direction = Math.sign(gs.dx)
             Animated.timing(imagePosition, {
                 toValue: direction*width,
                 duration: 250,
                 useNativeDriver: false,
             }).start();
         }
            Animated.timing(imagePosition, {
                toValue: 0,
                duration: 250,
                useNativeDriver: false,
            }).start(() =>
             this.handleSwipe(),
             this.pairwiseComparision(teamSelected),
            );
        }
    }); 

    imagePanResponderOne = this.handleImagePanResponder(this.imageXPosition, 0);
    imagePanResponderTwo = this.handleImagePanResponder(this.imageYPosition, 1);


    handleSwipe = () => {
        this.setState(() => ({
            teamIndexOne: Math.floor(32 * Math.random()),
            teamIndexTwo: Math.floor(32 * Math.random()),
        }),() => {});
        if(this.state.teamIndexOne == this.state.teamIndexTwo){
            this.handleSwipe();
        }
    }

    pairwiseComparision = (teamSelected) => {
        teamAResult = 1;
        teamBResult = 0;
        if(teamSelected == 1){
            teamAResult = 0;
            teamBResult = 1;
        }
        ratingTeamA = this.state.teamsRating[this.state.teamIndexOne],
        ratingTeamB = this.state.teamsRating[this.state.teamIndexTwo],
        expectedScoreA = 1/(1+10 **((ratingTeamA-ratingTeamB)/400)),
        expectedScoreB = 1/(1+10 **((ratingTeamB-ratingTeamA)/400)),
        newTeamRatingA = ratingTeamA + 10*(teamAResult-expectedScoreA),
        newTeamRatingB = ratingTeamB + 10*(teamBResult-expectedScoreB),
        tempRating = this.state.teamsRating;
        tempRating[this.state.teamIndexOne] = newTeamRatingA;
        tempRating[this.state.teamIndexTwo] = newTeamRatingB;
        this.setState(() => ({
            teamsRating: tempRating,
        }),() => {});
    }

    handlePress = () => {
        this.props.handleRatingPress(this.state.teamsRating);
    }

    render() {
        return (

            <View style = {styles.container}>
                <View>
                    <Button title= "ratings" onPress={this.handlePress}/>
                </View>
                <View style = {styles.wrapper}>
                    <Animated.Image {...this.imagePanResponderOne.panHandlers} 
                    source={{uri: 'https://peter-tanner.com/moneypuck/logos/' + this.props.teamInfo[this.state.teamIndexOne].abbreviation+'.png'}}
                    style={[{ left: this.imageXPosition}, styles.image]}/>
                </View>
                <View style = {styles.wrapper}>
                    <Animated.Image {...this.imagePanResponderTwo.panHandlers} 
                    source={{uri: 'https://peter-tanner.com/moneypuck/logos/' + this.props.teamInfo[this.state.teamIndexTwo].abbreviation+'.png'}}
                    style={[{ left: this.imageYPosition}, styles.image]}/>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        paddingTop: 50,
        alignItems:'center',
        justifyContent: 'space-around'
    },
    image: {
        width: 150,
        height: 100,
      },
    
    wrapper: {
        flex:1,
    },
})

export default Team;